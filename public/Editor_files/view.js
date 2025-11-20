var RemoveFileDropzoneText = "Remove file";
var EditorSavings1Text = "Saving...";
var EditorSavings1Text_es = "Ahorro...";
var EditorSavings1Text_pt = "Salvando...";
var EditorSavings1Text_it = "Salvataggio...";
var EditorSavings1Text_fr = "Économie...";
var EditorSavingsConvertBtnText = "Your document is saved. Click CONVERT to Proceed.";
var EditorSavingsConvertBtnText_es = "Su documento está guardado. Haga clic en Convertir para continuar.";
var EditorSavingsConvertBtnText_pt = "Seu documento é salvo. Clique em Converter para continuar.";
var EditorSavingsConvertBtnText_it = "Il tuo documento è stato salvato. Fai clic su Converti in Procedi.";
var EditorSavingsConvertBtnText_fr = "Votre document est enregistré. Cliquez sur Convertir pour continuer.";
var ForSignatureValidError = "Must be a valid email address";
var EmailAttachMessageText = "Hi, I’m sending you a document through PDFSimpli. Thanks!";
var EmailAttachMessageText_op = " Hola, te estoy enviando un documento a través de PDFSimpli. ¡Gracias!";
var ForSignFieldsError = "*Please fill required fields.";
var EmailAttachFileShared = "File shared";
var PasswordSignupAlertText = "Passwords must be at least 6 characters.";
var ErrorFeedbackText = "Fill at least one field";
var ErrorFeedbackText_es = "Rellena al menos un campo";
var ErrorFeedbackText_pt = "Preencha pelo menos um campo";
var ErrorFeedbackText_it = "Riempi almeno un campo";
var ErrorFeedbackText_fr = "Remplir au moins un champ";
var SignatureText = "Signature";
var InsertYourText = "Insert your text";
var EditText = "Edit";
var CopyText = "Copy";
var DeleteText = "Delete";
var docType = "";
var isTranslate = "";

if (window.location.href.includes("istranslate=true")) {
    isTranslate = "true";
}

$(function () {
    $("#sortable").sortable();
    $("#sortable").disableSelection();
    /* iOS re-orientation fix */
    if (navigator.userAgent.match(/iPhone/i) || navigator.userAgent.match(/iPad/i)) {
        /* iOS hides Safari address bar */
        window.addEventListener("load", function () {
            setTimeout(function () {
                window.scrollTo(0, 1);
            }, 1000);
        });
    }
});




$(document).ready(function () {
    //to set hidden fields value
    var filePath = tempFilePath + GetQueryStringParams("unqn");
    document.getElementById('documentFilePath').value = filePath;
    document.getElementById('docStatus').value = "";
    document.getElementById('ClientSideAjaxTimeOut').value = "60000";
    document.getElementById('renderFileName').value = GetQueryStringParams("unqn");
    docType = GetQueryStringParams("ofn");
    document.getElementById('hdnSignature').value = signature;
    document.getElementById('originalFileUrl').value = filePath;
    document.getElementById('abcidhdn').value = "0";
    document.getElementById('hdnToFormat').value = ".pdf";
    document.getElementById('convertedFileFormat').value = GetQueryStringParams("to");
    document.getElementById('CultureInfo').value = "";
    document.getElementById('uniqueFileName').value = GetQueryStringParams("npdf");

   
    if (!!GetQueryStringParams("prtlSrc")) {        
        var prtlCD = GetQueryStringParams("prtlSrc");
        if (!!readCookie('vs_prtlSrc') == false || !!readCookie('prtlSrc') == false) {
            createCookie("prtlSrc", prtlCD, "1");
            createCookie("vs_prtlSrc", prtlCD, "1");
            var culture = fetchLocaleFromPortal(prtlCD);
            if (!!culture) {
                createCookie("cultureInfo", "/" + culture, 1)
            }
        }
    }
    $('#progress-modal').on('shown.bs.modal', function () {
        // Hide the "send-as-an-attachment" modal
        $('#send-as-an-attachment').modal('hide');
    });

});


function fetchLocaleFromPortal(prtlCD) {
    var locale = prtlCD.replace('PSOP', '').toLowerCase();
    if (prtlCD.toLowerCase().indexOf('tn') > -1) {
        locale = locale.replace('tn', '').toLowerCase();
    }
    return locale;
}

function createCookie(name, value, days) {
    var expires;

    if (days) {
        var date = new Date();
        date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
        expires = "; expires=" + date.toGMTString();
    } else {
        expires = "";
    }
    document.cookie = encodeURIComponent(name) + "=" + encodeURIComponent(value) + expires + "; path=/";
}

function readCookie(name) {
    var nameEQ = encodeURIComponent(name) + "=";
    var ca = document.cookie.split(';');
    for (var i = 0; i < ca.length; i++) {
        var c = ca[i];
        while (c.charAt(0) === ' ') c = c.substring(1, c.length);
        if (c.indexOf(nameEQ) === 0) return decodeURIComponent(c.substring(nameEQ.length, c.length));
    }
    return null;
}

function getAjaxServiceBaseUrl(action) {
    var pathname = serviceURL + "/userdocument/view-b.aspx"
    return pathname + "/" + action;
}

function generateUinqueIDentifier() {
    var d = new Date().getTime();
    var uuid = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
        var r = (d + Math.random() * 16) % 16 | 0;
        d = Math.floor(d / 16);
        return (c == 'x' ? r : (r & 0x3 | 0x8)).toString(16);
    });
    return uuid;
};

function SendFeedback() {
    if ($("#feedback-title").val() == "" || $("#feedback-textarea").val() == "") {
        $('#errorForFeedback').removeClass("hidden");
        var errorFeedbackAlert = window['ErrorFeedbackText']
        if (readCookie("cultureInfo")) {
            errorFeedbackAlert = window['ErrorFeedbackText_' + readCookie("cultureInfo").split('/')[1]]
        }  
        $('#errorForFeedback').text(errorFeedbackAlert);
    }
    else {
        $('#errorForFeedback').addClass("hidden");
        $("#progress-modal").modal("show");
        $.ajax({
            type: "POST",
            url: getAjaxServiceBaseUrl("SendFeedback"),
            contentType: "application/json; charset=utf-8",
            data: JSON.stringify({
                'title': $("#feedback-title").val(), 'message': $("#feedback-textarea").val()
            }),
            timeout: document.getElementById('ClientSideAjaxTimeOut').value,
            success: function (response) {
                $("#progress-modal").modal("hide");
                console.log("success: email sent");
                $("#fbackToggle").removeClass('toggled');
                $("#fback-section").removeClass('show');
                $("#feedback-title").val("");
                $("#feedback-textarea").val("");
            },
            error: function (x, t, error, b) {
                $("#progress-modal").modal("hide");
                console.log("Error: email sent");
            }
        });
    }
};