if (!window.jQuery) {
    var script = document.createElement('script');
    script.type = "text/javascript";
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/jquery/3.4.1/jquery.min.js";
    document.getElementsByTagName('head')[0].appendChild(script);
}
(function () {
    var timer = function () {
        if (window.jQuery) {
            initChatBotLoading(window.jQuery);
        } else {
            window.setTimeout(timer, 500);
        }
    };
    timer();
})();

// Function to extract UTM parameters from the URL
function getUTMParameters() {
    const urlParams = new URLSearchParams(window.location.search);

    //alert(urlParams);
    const utmSource = urlParams.get('utm_source');
    const utmMedium = urlParams.get('utm_medium');
    const utmCampaign = urlParams.get('utm_campaign');
    const utmTerm = urlParams.get('utm_term');
    const utmContent = urlParams.get('utm_content');
    const utmGclid = urlParams.get('gclid');

    if (utmSource || utmMedium || utmCampaign || utmTerm || utmContent || utmGclid) {
        return {
            utm_source: utmSource,
            utm_medium: utmMedium,
            utm_campaign: utmCampaign,
            utm_term: utmTerm,
            utm_content: utmContent,
            gclid: utmGclid
        };
    }

    return null;
}

// Function to store UTM parameters in localStorage
function storeUTMParameters(utmParams) {
    localStorage.setItem('utm_source', utmParams.utm_source);
    localStorage.setItem('utm_medium', utmParams.utm_medium);
    localStorage.setItem('utm_campaign', utmParams.utm_campaign);
    localStorage.setItem('utm_term', utmParams.utm_term);
    localStorage.setItem('utm_content', utmParams.utm_content);
    localStorage.setItem('gclid', utmParams.gclid);
}

// Function to check for existing UTM parameters in localStorage
function checkAndStoreUTM() {
    const currentUTM = getUTMParameters();

    if (currentUTM) {
        const storedUTMSource = localStorage.getItem('utm_source');
        const storedUTMMedium = localStorage.getItem('utm_medium');
        const storedUTMCampaign = localStorage.getItem('utm_campaign');
        const storedUTMTerm = localStorage.getItem('utm_term');
        const storedUTMContent = localStorage.getItem('utm_content');
        const storedUTMGclid = localStorage.getItem('gclid');

        // If no UTM parameters are stored or new UTM parameters are detected, store the new ones
        if (
            !storedUTMSource ||
            !storedUTMMedium ||
            !storedUTMCampaign ||
            !storedUTMTerm ||
            !storedUTMContent ||
            !storedUTMGclid ||
            storedUTMSource !== currentUTM.utm_source ||
            storedUTMMedium !== currentUTM.utm_medium ||
            storedUTMCampaign !== currentUTM.utm_campaign ||
            storedUTMTerm !== currentUTM.utm_term ||
            storedUTMContent !== currentUTM.utm_content ||
            storedUTMGclid !== currentUTM.gclid
        ) {
            storeUTMParameters(currentUTM);
        }
    }
}

// Call the function to check and store UTM parameters
checkAndStoreUTM();

// // Optional: Clear UTM parameters from localStorage when the browser is closed
// window.addEventListener('beforeunload', function () {
//     localStorage.removeItem('utm_source');
//     localStorage.removeItem('utm_medium');
//     localStorage.removeItem('utm_campaign');
// });


function showLoader(){
    $('#cb__sending').show();
}

function hideLoader(){
    $('#cb__sending').hide();
}

function scrollToBottom(){
    $('.cb__modal_body').animate({ scrollTop: $('.cb__modal_body').prop("scrollHeight")}, 1000);
}

function initChatBotLoading($) {

    let staticUrl = 'https://chitkara-bot.itmatic.io/public/frontend';
    window.cb__config = JSON.parse(`{"toggleText":"Hi there, have a question? Text us here.","sendSms":"Send SMS","headingText":"We're there to help.","successHeading":"successHeading","successMessage":"successHeading","successPhone":"","buttonBackgroundColor":"#000000","brandColor":"#000000","iconUrl":"${staticUrl}/images/chat.png","executiveUrl":"${staticUrl}/images/chitkara_logo.svg","userUrl":"${staticUrl}/images/user.svg","welcomeText":"Enter your information, and our team will text you shortly","confirmationMessage":"We received your message","confirmationDescription":"Thanks. Our team will get in touch.","appIdentifier":"FRR3OWNYPBZ4OZ3D9VVN34LCRHRE2S6WA67","embedCode":"<script type=\\"text/javascript\\">\\n    window.cb__config = {\\n        appId: 'FRR3OWNYPBZ4OZ3D9VVN34LCRHRE2S6WA67'\\n   }\\n</script>\\n\\n<link href=\\"${staticUrl}/embed.css\\" rel=\\"stylesheet\\">\\n<script src=\\"${staticUrl}/embed.js\\"></script>\\n","email":"hardeep@itmatic.io","icon":{"position":1,"selectedIndex":0,"margins":[10,10,10]},"executive":{"selectedIndex":1}}`);
            cb__initialize();

    $(document).on('click','#send', function (e){
        const messageInput = $('#message');
        let message = messageInput.val().trim();
        if(!message){
            return;
        }
        sendMessage(message);
    });

    $(document).ready(function () {
        if (localStorage.getItem('wasVisited') == 1) {
            $('.cb__prompt').addClass('cb__hide_prompt');
        }
    });


    function sendMessage(message, append = true){
        const messageContainer = $('#messages');
        const messageInput = $('#message');

        if(append) {
            let html = `<div class="cb__sendsms_page my">
                <div id="cb__sendsms">${message}</div>
                <img class="cb_admin-icon" src="${window.settings.userUrl}" alt="admin"/>
           
            </div>`
            messageContainer.append(html);
        }

        scrollToBottom();


        messageInput.val('');

        const ajaxSettings = {
            "url": "https://chitkara-bot.itmatic.io/public/index.php/whatsapp/process",
            "method": "POST",
            "timeout": 0,
            "headers": {
                "Content-Type": "application/json"
            },
            "data": JSON.stringify({
                "messages": [
                    {
                        "channel": "web",
                        "from": window.phone,
                        "text": {
                            "body": message,
                            "utms": localStorage.getItem('utm_source'),
                            "utmm": localStorage.getItem('utm_medium'),
                            "utmc": localStorage.getItem('utm_campaign'),
                            "utmt": localStorage.getItem('utm_term'),
                            "utmco": localStorage.getItem('utm_content'),
                            "gclid": localStorage.getItem('gclid')
                        }
                    }
                ]
            }),
        };


        showLoader();
        $.ajax(ajaxSettings).done(function (response) {
            const {messages, phone} = response;
            if(phone) {
                window.phone = phone;
            }
            hideLoader();
            messages.map(m=>{
                let html = `<div class="cb__sendsms_page">
                <img class="cb_admin-icon" src="${window.settings.executiveUrl}" alt="admin"/>
                <div id="cb__sendsms">${m}</div>
            </div>`
                $('#messages').append(html);
            })
            scrollToBottom()

        });
    }

    function cb__initialize() {
        let settings = window.cb__config;
        window.settings = settings;
        window.phone = Date.now();
        let iconSettings = settings.icon;
        if (!iconSettings) {
            settings.icon = { position: 1, selectedIndex: 0, margins: [30, 30, 30] };
        }
        if (!settings.icon.margins) {
            settings.icon.margins = [30, 30, 30];
        }

        let executiveSettings = settings.executive;
        if (!executiveSettings) {
            settings.executive = { selectedIndex: 0 };
        }

        let baseUrl = 'https://qachat.zingitapps.com/';

        let iconUrl = baseUrl + 'assets/chaticon.png';
        if (settings.icon.selectedIndex === 0) {
            iconUrl = baseUrl + 'assets/chaticon.png';
        }
        if (settings.icon.selectedIndex === 1) {
            iconUrl = baseUrl + 'assets/chaticon2.png';
        }
        if (settings.icon.selectedIndex === 2) {
            iconUrl = settings.iconUrl;
        }


        let position = 'right';
        if (settings.icon.position === 0) {
            position = 'left';
        }
        let margins = settings.icon.margins;

        let html = `    <div class="cb__prompt ${position}" id="cb__prompt" style="${(position === 'left' ? 'left:' + (parseInt(margins[0]) - 35) : 'right:' + (parseInt(margins[2]) - 0)) + 'px!important;bottom:' + (parseInt(margins[1]) + 60) + 'px!important'}">
        <button class="cb__prompt__closeButton">close</button>
        <div class="cb__prompt__messageBubble" id="cb__prompt__messageBubble">
            <div class="cb_prompt__avatarCustom cb_prompt__avatarCustom--BRight"
            style="background-image: url('${settings.executiveUrl}');">
                
            </div>
            <div class="cb__prompt__promptText">
                <div id="cb__prompt__promptText">Hi there, have a question? Text us here.</div>
            </div>
        </div>
    </div>


    <!--    Modal Design-->
    <div class="cb__modal  ${position}" style="${(position === 'left' ? 'left:' + (parseInt(margins[0])) : 'right:' + (parseInt(margins[2]) - 0)) + 'px!important;bottom:' + (parseInt(margins[1]) + 80) + 'px!important'}">
        <div class="cb__modal_header">
            <img class="cb-full-logo" src="${staticUrl}/images/cu-logo.png" alt="logo" />
            <img class="cb-fevicon" src="${staticUrl}/images/cu-fevicon.png" alt="logo" />
        </div>
        <div class="cb__modal_body">
        <div id="messages">
            
        </div>


            <div id="cb__sending" class="cb__spinner">
                <div class="cb__bounce1"></div>
                <div class="cb__bounce2"></div>
                <div class="cb__bounce3"></div>
            </div>
        </div>

        <div class="cb-modal-input">
        <div class="cb-modal-chitkara-inputbox">
        <input type="text" id="message" placeholder="Type Your message" autofocus>
        <button id="send" type="button">Send</button>
        </div>
        </div>
        <div class="cb__modal_footer" style="background:#d00000;">
            <!--<img src="http://dngl1vyyqycu5.cloudfront.net/images/logo.png" alt="add"/> Powered by Zingit-->
           
        </div>
    </div>

    <!--    Bubble Bottom-->
    <div class="cb__contact_bubble  ${position}" style="${(position === 'left' ? 'left:' + margins[0] : 'right:' + margins[0]) + 'px!important;bottom:' + margins[1] + 'px!important'}">
        <a href="#">
            <div class="cb__button_cntainer">
                <div class="cb__open"><img src="${iconUrl}" alt="add"/></div>
                <div class="cb__close"><img src="${baseUrl}assets/close-icon.png" alt="sub"/></div>
            </div>
        </a>
    </div>`;

        $('body').append(html);
        sendMessage("RESET", false);

        // Show Modal on click icon
        $('.cb__contact_bubble').click(function () {
            $('.cb__contact_bubble').toggleClass('cb__rotate_bubble');
            $('.cb__modal').toggleClass('cb__show_modal');
            $('.cb__prompt').addClass('cb__hide_prompt');
            $('html, body').animate({
                scrollTop: $('.cb__contact_bubble').offset().bottom + 150
            }, 500);
        });


        // Hide Bubble on click close
        $('.cb__prompt__closeButton').click(function () {
            localStorage.setItem('wasVisited', 1);
            $('.cb__prompt').addClass('cb__hide_prompt');
        });

        // Show Modal on click bubble
        $('#cb__prompt__messageBubble').click(function () {
            $('.cb__contact_bubble').toggleClass('cb__rotate_bubble');
            $('.cb__modal').addClass('cb__show_modal');
            $('.cb__prompt').addClass('cb__hide_prompt');
            $('html, body').animate({
                scrollTop: $('.cb__contact_bubble').offset().bottom + 150
            }, 500);
        });



        $('#cb__sending').hide();
        $('#cb__prompt__promptText').text(settings.toggleText);
        $('#cb__pop_heading').text(settings.headingText);
        $('#cb__success__heading').text(settings.confirmationMessage);
        $('#cb__success__message').text(settings.confirmationDescription);
        $('#cb__success__phone').text(settings.successPhone);

        settings.brandColor = settings.buttonBackgroundColor;
        setTimeout(function () {
            $('#cb__prompt').css('display', 'flex');
        }, 3000);
        $(`<style type='text/css'>
    @keyframes sonarWav
    {
      40% {
        box-shadow: 0 0 0px 15px #d00000, 0 0 0px 30px #d00000;
      }
      100% {
        box-shadow: 0 0 0 0 #d00000a8;
      }
    }
    
    .cb_prompt__avatarCustom img {
        border: 1px solid ${settings.brandColor};
    }
    
    .cb__prompt__messageBubble::after{
        ${position}: 18px!important;
    }    

    .cb__contact_bubble a {
        background: #d00000  !important;
    }
    .cb__contact_bubble.right.cb__rotate_bubble a{
        background: #000000  !important;
        box-shadow: 0 10px 20px #000000c9;
    }
    

    .cb__modal_header {
        background: #000000 !important;
    }

   .cb__sendsms_page.cb__status_msg .cb__top_border {
        background: ${settings.brandColor} !important;
    }

    .cb__status_msg .cb__sendsms a {
        color: ${settings.brandColor} !important;
        text-decoration: none;
    }

    .cb__modal_footer {
        background: ${settings.brandColor} !important;
    }

    .TextInput__Input:focus ~ label, .TextInput__Textarea:focus ~ label {
        color: ${settings.brandColor} !important;
    }

    .cb__textInput__Bar:before,
    .cb__textInput__Bar:after {
        background-color: ${settings.brandColor} !important;
    }

    .cb__textInput input:focus + .cb__textInput__Bar {
        background: ${settings.brandColor} !important;
    }

    .cb__textInput__Bar:before, .cb__textInput__Bar:after {
        background-color: ${settings.brandColor} !important;
    }

    .cb__sendButton.cb__sendButton--incomplete {
        background-color: ${settings.brandColor} !important;
        border-color: ${settings.brandColor} !important;
        font-weight: 500;
    }

    .cb__sendButton.cb__sendButton--valid:hover {
        background-color: ${settings.brandColor} !important;
        border-color: ${settings.brandColor} !important
    }

    .cb__legal a {
        color: ${settings.brandColor} !important;
    }

    .cb__sendButton {
        background-color: ${settings.brandColor} !important;
        border-color: ${settings.brandColor} !important;
    }

    .cb__sendButton.cb__sendButton--incomplete {
        background-color: ${settings.brandColor} !important;
        border-color: ${settings.brandColor} !important
    }


</style>`).appendTo("head");
    }
}
