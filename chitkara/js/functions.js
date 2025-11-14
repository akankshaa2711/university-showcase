//Accordian Action
var action = 'click';
var speed = "500";

/* MAIN MENU Function */
jQuery(".nav-item.dropdown-hover").hover(
  function () {
    jQuery(this).find(".nav-link").addClass("currentActive");
  },
  function () {
    jQuery(this).find(".nav-link").removeClass("currentActive");
  }
);
jQuery(window).on("scroll", function () {
  if (jQuery(this).scrollTop() > 50) {
    jQuery(".headerSection").addClass("scrolled");
  } else {
    jQuery(".headerSection").removeClass("scrolled");
  }
});

/* TAB MENU IN MAIN MENU  */
document.querySelectorAll('.sidebarMenuTabUG a').forEach(function (tabEl) {
  tabEl.addEventListener('mouseenter', function () {
    
    document.querySelectorAll('.sidebarMenuTabUG a').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.tab-paneUG').forEach(pane => {
      pane.classList.remove('show', 'active');
    });

    
    let tabTrigger = new bootstrap.Tab(tabEl);
    tabTrigger.show();
  });
});

document.querySelectorAll('.sidebarMenuTabPG a').forEach(function (tabE2) {
  tabE2.addEventListener('mouseenter', function () {
    
    document.querySelectorAll('.sidebarMenuTabPG a').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.tab-panePG').forEach(pane => {
      pane.classList.remove('show', 'active');
    });

    
    let tabTrigger1 = new bootstrap.Tab(tabE2);
    tabTrigger1.show();
  });
});

document.querySelectorAll('.sidebarMenuTabOnline a').forEach(function (tabE3) {
  tabE3.addEventListener('mouseenter', function () {
    
    document.querySelectorAll('.sidebarMenuTabOnline a').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.tab-paneOnline').forEach(pane => {
      pane.classList.remove('show', 'active');
    });

    
    let tabTrigger2 = new bootstrap.Tab(tabE3);
    tabTrigger2.show();
  });
});



/* ADMISSION HELPLINE toggle */
jQuery('#toggle-button1').on('click', function(e){
  e.stopPropagation(); // prevent doc click closing immediately
  jQuery('#navToggle1').toggleClass('active');
  jQuery("#navToggle1").parent().toggleClass("topAdmissionNHover1");
  jQuery('#button1').toggleClass("closeLines1");
});

// Close if clicked outside
jQuery(document).on('click', function(e) {
  if (!jQuery(e.target).closest('#navToggle1, #toggle-button1').length) {
    jQuery('#navToggle1').removeClass('active');
    jQuery("#navToggle1").parent().removeClass("topAdmissionNHover1");
    jQuery('#button1').removeClass("closeLines1");
  }
});


/*  */

//Document.Ready
jQuery(document).ready(function(){
  //Question handler
jQuery('li.q').on(action, function(){
  //gets next element
  //opens .a of selected question
jQuery(this).next().slideToggle(speed)
    //selects all other answers and slides up any open answer
    .siblings('li.a').slideUp();
  
  //Grab img from clicked question
var img = jQuery(this).children('img');
  //Remove Rotate class from all images except the active
  jQuery('img').not(img).removeClass('rotate');
  //toggle rotate class
  img.toggleClass('rotate');

});//End on click
});//End Ready


// JavaScript Document
myVar = "";
didVar = "";
iCNT="";
jCNT="";
$(function() {
			var pull 		= $('#pull');
				menu 		= $('.topLinks');
				menuHeight	= menu.height();

			$(pull).on('click', function(e) {
				e.preventDefault();
				menu.slideToggle();
			});

			$(window).resize(function(){
        		var w = $(window).width();
        		if(w > 320 && menu.is(':hidden')) {
        			menu.removeAttr('style');
        		}
    		});
		});
		
//Jquery Accordion
jQuery(document).ready(function() {
  //toggle the component with class accordion_body
  jQuery(".accordion_head").click(function() {
    if (jQuery('.accordion_body').is(':visible')) {
      jQuery(".accordion_body").slideUp(300);
      jQuery(".plusminus").text('+');
    }
    if (jQuery(this).next(".accordion_body").is(':visible')) {
      jQuery(this).next(".accordion_body").slideUp(300);
      jQuery(this).children(".plusminus").text('+');
    } else {
      jQuery(this).next(".accordion_body").slideDown(300);
      jQuery(this).children(".plusminus").text('-');
    }
  });
});


//Jquery Accordion
jQuery(document).ready(function() {
  //toggle the component with class accordion_body
  jQuery(".accordion_headLP").click(function() {
    if (jQuery('.accordion_bodyLP').is(':visible')) {
      jQuery(".accordion_bodyLP").slideUp(300);
      jQuery(".plusminusLP").text('+');
    }
    if (jQuery(this).next(".accordion_bodyLP").is(':visible')) {
      jQuery(this).next(".accordion_bodyLP").slideUp(300);
      jQuery(this).children(".plusminusLP").text('+');
    } else {
      jQuery(this).next(".accordion_bodyLP").slideDown(300);
      jQuery(this).children(".plusminusLP").text('-');
    }
  });
});
		
// BX SLIDER
$(document).ready(function(){
var slider = $('.bxslider').bxSlider({
 mode: 'horizontal',

  slideMargin: 5
});

$('#reload-slider').click(function(e){
  e.preventDefault();
  slider.reloadSlider({
    mode: 'fade',
    auto: true,
    pause: 100,
    speed: 500
  });
});
  });
  


/* GET IN TOUCH FORM */
function trim(s)
{
	var l=0; var r=s.length -1;
	while(l < s.length && s[l] == ' ')
	{	l++; }
	while(r > l && s[r] == ' ')
	{	r-=1;	}
	return s.substring(l, r+1);
}
    function ValidateEmail(inputText)  
    {  
    var mailformat = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;  
     if(inputText.match(mailformat))  
    {  
    return true;  
    }  
    else  
    {  
    return false;  
    }  
    }  
function Validate()
        {
           var x = trim(document.getElementById('your-name').value);
           var y = trim(document.getElementById('tel-426').value);
		   var z = trim(document.getElementById('email').value);
           
		   document.getElementById('btnL').style.display=''; 
		   document.getElementById('btnS').style.display='none';
		   document.getElementById('err1').style.display='none';
		   document.getElementById('err3').style.display='none';
		   document.getElementById('err2').style.display='none';
		   document.getElementById('err4').style.display='none';

		   var regex = /^[a-zA-Z. ]*$/;
		   if (x=='') {
			  document.getElementById('err1').innerHTML='Required';
			  document.getElementById('err1').style.display='';
			   document.getElementById('btnL').style.display='none'; 
			  document.getElementById('btnS').style.display='';
			  document.getElementById('your-name').focus();
            
           }
           else if (!regex.test(x)) {
			  document.getElementById('err1').innerHTML='Invalid Name';
			  document.getElementById('err1').style.display='';
			  document.getElementById('btnS').style.display='';
			  document.getElementById('btnL').style.display='none'; 
			  document.getElementById('your-name').focus();
            
           }
           if (y=='') {
  			  document.getElementById('err2').innerHTML='Required';
			  document.getElementById('err2').style.display='';
			  document.getElementById('btnS').style.display='';
			  document.getElementById('btnL').style.display='none'; 
			  document.getElementById('tel-426').focus();
             
           }
           else if(isNaN(y)||y.indexOf(" ")!=-1)
           {
			  document.getElementById('err2').innerHTML='Enter numeric value';
			  document.getElementById('err2').style.display='';
			  document.getElementById('btnS').style.display='';
			  document.getElementById('btnL').style.display='none'; 
			  document.getElementById('tel-426').focus();
              
           }
           /*
		   else if (y.length<10)
           {
	 		   document.getElementById('err2').innerHTML='Invalid Mobile Number';
			   document.getElementById('err2').style.display='';
			   document.getElementById('tel-426').focus();
             
           }
           else if (y.charAt(0)!="9" && y.charAt(0)!="8" && y.charAt(0)!="7")
           {
               	document.getElementById('err2').innerHTML='Invalid Mobile Number';
	 		    document.getElementById('err2').style.display='';
				document.getElementById('tel-426').focus();				
                
           }
		   */	
			if(z!='') {
			  if(!ValidateEmail(z)) {
				document.getElementById('err4').innerHTML='Invalid Email Id';
			    document.getElementById('err4').style.display='';
				document.getElementById('btnS').style.display='';
				document.getElementById('btnL').style.display='none'; 
			    document.getElementById('email').focus(); 
			  } 
		   }
	
			
		   if(document.getElementById('err1').style.display=='none'  && document.getElementById('err2').style.display=='none') {
			  document.getElementById('btnL').style.display=''; 
			  if(document.getElementById('turl').value=='facebook') {
				fbq('track', 'Lead');
			  }
              document.getElementById('frmMail').submit();
		   }
        }

function ValidateCFEC()
        {
           var x = trim(document.getElementById('your-name').value);
           var y = trim(document.getElementById('tel-426').value);
		   
		   var pp = (document.getElementById('program').value);
		   var ee = trim(document.getElementById('email').value);
		   var mm = trim(document.getElementById('message').value);
		   
           
		   document.getElementById('err1').style.display='none';
		   document.getElementById('err3').style.display='none';
		   document.getElementById('err2').style.display='none';
		   document.getElementById('err4').style.display='none';
		   document.getElementById('err5').style.display='none';
		   document.getElementById('err6').style.display='none';
		   
		   var regex = /^[a-zA-Z. ]*$/;
		   if (x=='') {
			  document.getElementById('err1').innerHTML='Required';
			  document.getElementById('err1').style.display='';
			  document.getElementById('your-name').focus();
            
           }
           else if (!regex.test(x)) {
			  document.getElementById('err1').innerHTML='Invalid Name';
			  document.getElementById('err1').style.display='';
			  document.getElementById('your-name').focus();
            }
           if (y=='') {
  			  document.getElementById('err2').innerHTML='Required';
			  document.getElementById('err2').style.display='';
			  document.getElementById('tel-426').focus();
             
           }
           else if(isNaN(y)||y.indexOf(" ")!=-1)
           {
			  document.getElementById('err2').innerHTML='Enter numeric value';
			  document.getElementById('err2').style.display='';
			  document.getElementById('tel-426').focus();
              
           }
           else if (y.length<10)
           {
	 		   document.getElementById('err2').innerHTML='Invalid Mobile Number';
			   document.getElementById('err2').style.display='';
			   document.getElementById('tel-426').focus();
             
           }
           else if (y.charAt(0)!="9" && y.charAt(0)!="8" && y.charAt(0)!="7")
           {
               	document.getElementById('err2').innerHTML='Invalid Mobile Number';
	 		    document.getElementById('err2').style.display='';
				document.getElementById('tel-426').focus();				
                
           }
		   
		   if (ee=='') {
			  document.getElementById('err3').innerHTML='Required';
			  document.getElementById('err3').style.display='';
			  document.getElementById('email').focus();
           }
		   
		   if(ee!='') {
		      if(!validateEmail(ee)) {
			    document.getElementById('err3').innerHTML='Required';
			    document.getElementById('err3').style.display='';
			    document.getElementById('email').focus();
			  }
		   }
		   
		    if (pp=='') {
			  document.getElementById('err4').innerHTML='Select Program Name';
			  document.getElementById('err4').style.display='';
			  document.getElementById('progam').focus();
            
           }
		   
		   if (mm=='') {
			  document.getElementById('err5').innerHTML='Enter Message';
			  document.getElementById('err5').style.display='';
			  document.getElementById('message').focus();
            
           }
		   
	 document.getElementById('frmMail').submit();return false;
		   if(document.getElementById('err1').style.display=='none'  && document.getElementById('err2').style.display=='none' && document.getElementById('err3').style.display=='none' && document.getElementById('err4').style.display=='none' && 
		   document.getElementById('err5').style.display=='none') {
            document.getElementById('frmMail').submit();
		   }
        }		
		
/* MOBILE POPUP CODE */		
  function isNumeric(s) {
            var str = "0123456789";
            return isCharsInBag (s, str);
        }
        
        function isCharsInBag (s, bag) {
            var i;
            // Search through string's characters one by one.
            // If character is in bag, append to returnString.
            if(s == null) {
                    return false;
                }
            for (i = 0; i < s.length; i++)
            {
                // Check that current character isn't whitespace.
                var c = s.charAt(i);
                if (bag.indexOf(c) == -1) return false;
            }
            return true;
        }
        
        function trim(str){
            str = str.replace(/^\s+/, '');
            for (var i = str.length - 1; i >= 0; i--) {
                if (/\S/.test(str.charAt(i))) {
                    str = str.substring(0, i + 1);
                    break;
                }
            } 
            return str;
        }
        
        function isMobile(s) {
            if(trim(s)=='') {
              return false; 
            } 
            if(!isNumeric(trim(s))) {
              return false; 
            } 
            var PNum = new String(s);
            
            var regex = /^\d{10}$/; 
            if(regex.test(PNum))
              return true;
            else
              return false;
        }
        
        function generateQueryString(frmName) {
              frmObj = document.forms[frmName].elements;
              len = frmObj.length;
              queryString = '';
              for(i=0;i<len;i++) {
                try{ // try-catch block added to prevent problem regarding fieldset element
                  if(frmObj[i].type.toUpperCase() == 'TEXT') {
                      frmObj[i].value=frmObj[i].value.replace('','"');
                      frmObj[i].value=frmObj[i].value.replace('','"');
                  }
                  if(frmObj[i].checked == true && (frmObj[i].type =='radio' || frmObj[i].type =='checkbox')) {
                        if(queryString!='') {
                            queryString +='&';
                        }
                    queryString +=frmObj[i].name + '=' + frmObj[i].value;
                  }
                  else if (frmObj[i].type !='radio' && frmObj[i].type !='checkbox') {
                        if(frmObj[i].type == 'select-multiple') {
                            eleName = frmObj[i].name;
                            eleLength = frmObj[eleName].length;
                            selectedEle='';
                            for(m=0;m<eleLength;m++) {
                                if (frmObj[i][m].selected == true) {
                                    if (selectedEle != '') {
                                        selectedEle += ',';
                                    }
                                    selectedEle += frmObj[i][m].value;
                                }
                            }
                            if(queryString!='') {
                                queryString +='&';
                            }
                            newEleName = eleName.replace('[]','');
                            queryString += newEleName+'='+selectedEle;
                        }
                        else {
                            if(queryString!='') {
                                queryString +='&';
                            }          
                            nm = frmObj[i].value;
                            nm = escape(nm);
                            //nm = nm.replace('%','');   // prototype js framework does not work with % in URL 
                            queryString +=frmObj[i].name + '=' + nm;

                        }
                  }
                }
                catch(e){
                
                }
              }
              return queryString;  
          }
        
        function getGo(str) {
           
            if(!isMobile(trim(str))) {
              alert("Please enter a valid 10 digit mobile number");
              document.frmLogin.mobileNo.focus();
              return false; 
           } 
           degreeName = document.getElementById('hiddenDegreeName').value;
		   ss = document.frmLogin.mobileNo.value;
		   ss = ss.substr((ss.length-4),4);	
		   iCNT=60;
           document.getElementById('chk1').style.display='';
		   document.getElementById('chk1a').style.display='';
		   document.getElementById('chk1').innerHTML="00:"+iCNT;  
		   document.getElementById('chk1a').innerHTML="&nbsp;Verification code has been sent to your mobile ******"+ss+".";
		   iCNT--;
		    myVar = setInterval(myTimer, 1000);
		   document.getElementById('iSend').style.display='none';
            var xmlHttp = false;
            if (window.XMLHttpRequest){ // Mozilla, Safari,...
               xmlHttp = new XMLHttpRequest();
               if (xmlHttp.overrideMimeType){
               // set type accordingly to anticipated content type
                xmlHttp.overrideMimeType('text/html');
               }
            }else if (window.ActiveXObject){ // IE
              try{
                xmlHttp = new ActiveXObject("Msxml2.XMLHTTP");
              }
             catch (e){
                    try {
                            xmlHttp = new ActiveXObject("Microsoft.XMLHTTP");
                    } catch (e) {}
                }
            }
            
            xmlHttp.onreadystatechange=function() {
                if(xmlHttp.readyState==4){
                   var result = xmlHttp.responseText.replace(/^\s*/, "").replace(/\s*$/, "");
                   if(result!="Successful") {
					 //document.getElementById('chk1').style.display='none';
					 //document.getElementById('iSend').style.display='';
                     //alert("Mobile Number does not exist");
                     document.getElementById('mobileNo').focus();
                   }
                   else {
                   	  document.getElementById('mobileCode').focus();
                   }
                   return false;
                }//end if readyState==4
            }
            var params = "id="+str+"&degreeName="+degreeName;
            var url = 'https://www.chitkara.edu.in/Mobile/ajaxCheck.php';
			xmlHttp.open("POST", url, true);
            xmlHttp.setRequestHeader("Content-Type", "application/x-www-form-urlencoded;charset=tis-620"); // set Header
            xmlHttp.send(params);
            return false;
        }
		
		function getDid() {
           
            if(!isMobile(trim(document.getElementById('mobileNo').value))) {
              alert("Please enter a valid 10 digit mobile number");
              document.frmLogin.mobileNo.focus();
              return false; 
           } 
		   str = document.getElementById('mobileNo').value;
           degreeName = document.getElementById('hiddenDegreeName').value;
		   ss = document.frmLogin.mobileNo.value;
		   ss = ss.substr((ss.length-4),4);	
		   jCNT=20;
		   document.getElementById('chk1c').innerHTML='<span style="background: #f2e1de; border: 1px solid #e3b6ae; font-weight: bold; padding: 5px 10px; text-align:center; width:95%;display:block;margin:0px 5%;">&nbsp;Verification code has been sent to your mobile</span>';
		   jCNT--;
		   didVar = setInterval(myTimer2, 1000);
		   document.getElementById('iSend').style.display='none';
            var xmlHttp = false;
            if (window.XMLHttpRequest){ // Mozilla, Safari,...
               xmlHttp = new XMLHttpRequest();
               if (xmlHttp.overrideMimeType){
               // set type accordingly to anticipated content type
                xmlHttp.overrideMimeType('text/html');
               }
            }else if (window.ActiveXObject){ // IE
              try{
                xmlHttp = new ActiveXObject("Msxml2.XMLHTTP");
              }
             catch (e){
                    try {
                            xmlHttp = new ActiveXObject("Microsoft.XMLHTTP");
                    } catch (e) {}
                }
            }
            
            xmlHttp.onreadystatechange=function() {
                if(xmlHttp.readyState==4){
                   var result = xmlHttp.responseText.replace(/^\s*/, "").replace(/\s*$/, "");
                   if(result!="Successful") {
                     document.getElementById('mobileNo').focus();
                   }
                   else {
                   	  document.getElementById('mobileCode').focus();
                   }
                   return false;
                }//end if readyState==4
            }
            var params = "act=cal&id="+str+"&degreeName="+degreeName;
            var url = 'https://www.chitkara.edu.in/Mobile/ajaxCheck.php';
			xmlHttp.open("POST", url, true);
            xmlHttp.setRequestHeader("Content-Type", "application/x-www-form-urlencoded;charset=tis-620"); // set Header
            xmlHttp.send(params);
            return false;
        }
		
		function myTimer2() {
	 	   if(didVar=='') return false;	
		   if(jCNT<=0) {
			 document.getElementById('chk1').style.display='none';
			 document.getElementById('chk1a').style.display='none';
		     document.getElementById('iSend').style.display='';
			 document.getElementById('chk1c').innerHTML='';
			 document.getElementById('chk1c').style.display='none';
		     clearInterval(didVar);  
		   }
		   else {
			 document.getElementById('chk1c').innerHTML="00:"+iCNT;  
			 document.getElementById('chk1c').innerHTML='<span style="background: #f2e1de; border: 1px solid #e3b6ae; font-weight: bold; padding: 5px 10px; text-align:center; width:95%;display:block;margin:0px 5%;">&nbsp;Verification code has been sent to your mobile</span>';
		     jCNT--;
		   }	
		}
        
		function myTimer() {
	 	   if(myVar=='') return false;	
		   if(iCNT<=0) {
			 document.getElementById('chk1').style.display='none';
			 document.getElementById('chk1a').style.display='none';
		     document.getElementById('iSend').style.display='';
			 document.getElementById('chk1c').style.display='';
			 document.getElementById('chk1c').innerHTML='<a onClick="getDid();return false;" style="background: #f2e1de; border: 1px solid #e3b6ae; font-weight: bold; padding: 5px 10px;cursor: pointer;text-align:center;width:95%; display:block;margin:0px 5%;">Resend the code...!</a>';
		     clearInterval(myVar);  
		   }
		   else {
			 document.getElementById('chk1c').innerHTML='';  
			 document.getElementById('chk1c').style.display='none';  
			 document.getElementById('chk1').innerHTML="00:"+iCNT;  
		     document.getElementById('chk1a').innerHTML="&nbsp;Verification code has been sent to your mobile ******"+ss+".";
		     iCNT--;
		   }	
		}
		
		function myTimerG() {
	 	   if(myVar=='') return false;	
		   if(iCNT<=0) {
			 document.getElementById('chktm1').style.display='none';
			 document.getElementById('chktm2').style.display='';
		     document.getElementById('iSend1').style.display='';
			 document.getElementById('iSend2').style.display='';
			
			// document.getElementById('chk1b').innerHTML='<a onClick="getDid();return false;" style="background: #f2e1de; border: 1px solid #e3b6ae; font-weight: bold; padding: 5px 10px;cursor: pointer;text-align:center;width:95%; display:block;margin:0px 5%;">Resend the code...!</a>';
		     clearInterval(myVar);  
		   }
		   else {
			 //document.getElementById('chk1c').innerHTML='';  
			 //document.getElementById('chk1c').style.display='none';  
			 document.getElementById('chktm1').style.display='';
			 document.getElementById('chktm2').style.display='none';
			 document.getElementById('chktm1').innerHTML="00:"+iCNT;  
		     //document.getElementById('chk1a').innerHTML="&nbsp;Verification code has been sent to your mobile ******"+ss+".";
		     iCNT--;
		   }	
		}
		
        function validation() {
           
		   try {
            str = trim(document.getElementById('mobileNo').value);
            strCode = trim(document.getElementById('mobileCode').value);
            degreeName = document.getElementById('hiddenDegreeName').value;
            hiddenDownloadId = document.getElementById('hiddenDownloadId').value;
			
			utm_source = document.getElementById('m_utm_source').value;
			utm_medium = document.getElementById('m_utm_medium').value;
			utm_campaign = document.getElementById('m_utm_campaign').value;
			utm_term = document.getElementById('m_utm_term').value;
			utm_content = document.getElementById('m_utm_content').value;
			url = document.getElementById('m_url').value;
			turl = document.getElementById('m_turl').value;
            
            if(!isMobile(trim(str))) {
              alert("Please enter a valid 10 digit mobile number");
              document.frmLogin.mobileNo.focus();
              return false; 
            } 
            
            if(strCode=='') {
              alert("Please enter the verification code");
              document.frmLogin.mobileCode.focus();
              return false; 
            } 
            
            qstr = "id="+str+"&code="+strCode+"&hiddenDownloadId="+hiddenDownloadId+"&degreeName="+degreeName;
			qstr += "&utm_source="+utm_source+"&utm_medium="+utm_medium+"&utm_campaign="+utm_campaign+"&utm_term="+utm_term+"&utm_content="+utm_content;
			qstr += "&turl="+turl+"&url="+url;
            
            document.getElementById('chk11').style.display='';
            var xmlHttp = false;
            if (window.XMLHttpRequest){ // Mozilla, Safari,...
               xmlHttp = new XMLHttpRequest();
               if (xmlHttp.overrideMimeType){
               // set type accordingly to anticipated content type
                xmlHttp.overrideMimeType('text/html');
               }
            }else if (window.ActiveXObject){ // IE
              try{
                xmlHttp = new ActiveXObject("Msxml2.XMLHTTP");
              }
             catch (e){
                    try {
                            xmlHttp = new ActiveXObject("Microsoft.XMLHTTP");
                    } catch (e) {}
                }
            }
            
            xmlHttp.onreadystatechange=function() {
                if(xmlHttp.readyState==4){
                   var result = xmlHttp.responseText.replace(/^\s*/, "").replace(/\s*$/, "");
                   if(result!="Successful") {
                     alert("Validation code entered is wrong");
                     document.getElementById('mobileCode').focus();
                     document.getElementById('chk11').style.display='none';
					 document.getElementById('chk1a').style.display='none';
					 document.getElementById('chk1').style.display='none';
                     return false; 
                   }
                   else {
                   	 document.getElementById('chk11').style.display='none';
					 document.getElementById('chk1a').style.display='none';
					 document.getElementById('chk1').style.display='none';
                   	 // alert(qstr);
					 // ga('send','event','Download','Form','opt_label','opt_value');
					 ga('send', 'event', { eventCategory: 'Download', eventAction: 'Form'});
                   	 downloadCheck(qstr);
                   }
                   return false;
                }//end if readyState==4
            }
            var params = qstr;
            var url = 'https://www.chitkara.edu.in/Mobile/ajaxValidate.php';
            xmlHttp.open("POST", url, true);
            xmlHttp.setRequestHeader("Content-Type", "application/x-www-form-urlencoded;charset=tis-620"); // set Header
            xmlHttp.send(params);
            return false;
		   }catch(ex){}
        }
        
        function downloadCheck(qstr) {
            
            var url = 'https://www.chitkara.edu.in/Mobile/downloadFile.php?'+qstr;
            window.location = url;
            
            return false;
        }
        
        function blankValues(strDegreeName,hiddenDownloadId) {
		   document.getElementById('iSend').style.display='';
           document.getElementById('mobileNo').value='';
           document.getElementById('mobileCode').value='';
           document.getElementById('hiddenDegreeName').value='';
           document.getElementById('chk1').style.display="none";
           document.getElementById('chk11').style.display="none";
		   document.getElementById('chk1a').style.display='none';
		   document.getElementById('chk1c').style.display='none';
           document.getElementById('hiddenDownloadId').value='1';
           if(strDegreeName!='') {
             document.getElementById('hiddenDegreeName').value=strDegreeName;
             document.getElementById('hiddenDownloadId').value=hiddenDownloadId;
           }
        } 
		
		
		function validateEmail(email) {
    var re = /^([\w-]+(?:\.[\w-]+)*)@((?:[\w-]+\.)*\w[\w-]{0,66})\.([a-z]{2,6}(?:\.[a-z]{2})?)$/i;
    return re.test(email);
}

function downloadURL(url,param1,param2) {
  // ga('send','event','Download','Brochure','opt_label','opt_value');
  ga('send', 'event', { eventCategory: 'Download', eventAction: 'Brochure'});
  window.open(url,'_blank');
}

	function getGoGive(igId) {
            
			document.getElementById('thk').style.display='none';
			act='';
			str ='';
            g_name = trim(document.giving_back_form.g_name.value);
			father_name = trim(document.giving_back_form.father_name.value);
			g_email = trim(document.giving_back_form.g_email.value);
			g_stream = trim(document.giving_back_form.g_stream.value);
			g_college = trim(document.giving_back_form.g_college.value);
			g_batch = trim(document.giving_back_form.g_batch.value);
			g_phone = trim(document.giving_back_form.g_phone.value);
			g_verify = trim(document.giving_back_form.g_verify.value);
		     
			//if(igId=='2') {
			fid="";
			document.getElementById('err1').style.display='none';
			if (document.getElementById('g_name').value=='') {
			  document.getElementById('err1').style.display='block';
			  if(fid=='') fid="g_name";
			}
		   document.getElementById('err2').style.display='none';
		   if (document.getElementById('father_name').value=='') {
			 document.getElementById('err2').style.display='block';
			 if(fid=='') fid="father_name";
		   }
			document.getElementById('err3').style.display='none';
		   if (document.getElementById('g_email').value=='') {
			  document.getElementById('err3').innerHTML="Enter the email address";	  
			  document.getElementById('err3').style.display='block';
			  if(fid=='') fid="g_email";
		   }
		   if(trim(g_email)!='') {
		     if(!validateEmail(g_email)) {
			   document.getElementById('err3').innerHTML="Not a valid email address";	 
			   document.getElementById('err3').style.display='block';
			   if(fid=='') fid="g_email"; 
			 }
		   }
		   document.getElementById('err33').style.display='none';
		   if (document.getElementById('g_college').value=='') {
			 document.getElementById('err33').style.display='block';
			 if(fid=='') fid="g_college";
		   }
			document.getElementById('err4').style.display='none';
		   if (document.getElementById('g_stream').value=='') {
			 document.getElementById('err4').style.display='block';
			 if(fid=='') fid="g_stream";
		   }
			document.getElementById('err5').style.display='none';
		   if (document.getElementById('g_batch').value=='') {
			 document.getElementById('err5').style.display='block';
			 if(fid=='') fid="g_batch";
		   }
			document.getElementById('err6').style.display='none';
		   if (document.getElementById('g_phone').value=='') {
			 document.getElementById('err6').style.display='block';
			 if(fid=='') fid="g_phone";
		   }
		   
			
		   if(igId=='2') {
			   document.getElementById('err7').style.display='none';
			   if (document.getElementById('g_verify').value=='') {
				 document.getElementById('err7').style.display='block';
				 if(fid=='') fid="g_verify";
			   }
		   }
			   
		   if(fid!='') {
			 eval("document.getElementById('"+fid+"').focus();");
			 return false;
		   }
		   
		    if(igId=='1') {
				str = trim(document.getElementById('g_phone').value);
				if(!isMobile(trim(str))) {
				  alert("Please enter a valid 10 digit mobile number");
				  document.giving_back_form.g_phone.focus();
				  return false; 
				} 
			   ss = str;
			   ss = ss.substr((ss.length-4),4);	
			   iCNT=60;
			   document.getElementById('chktm1').style.display='';
			   document.getElementById('chktm2').style.display='';
			   document.getElementById('chktm1').innerHTML="00:"+iCNT;  
			   document.getElementById('iSend1').style.display='none'; 
			   //document.getElementById('chk1b').innerHTML="&nbsp;Verification code has been sent to your mobile ******"+ss+".";
			   iCNT--;
			   myVar = setInterval(myTimerG, 1000);
		    }
		   
			if(igId=='2') {
				 document.getElementById('chktm1').style.display='none';
			     document.getElementById('chktm2').style.display='none';
				 document.getElementById('iSend1').style.display='none'; 
	   			 document.getElementById('iSend2').style.display='none'; 
  			     act = 2;
			} 
			else {
				document.getElementById('iSend1').style.display='none'; 
	   			document.getElementById('iSend2').style.display='none'; 
			    act = 1;
			}
		  
		    qstr = "id="+str+"&act="+act+"&g_name="+g_name+"&father_name="+father_name+"&g_email="+g_email+"&g_stream="+g_stream+"&g_college="+g_college+"&g_batch="+g_batch;
		    qstr += "&g_phone="+g_phone+"&g_verify="+g_verify;
            var xmlHttp = false;
            if (window.XMLHttpRequest){ // Mozilla, Safari,...
               xmlHttp = new XMLHttpRequest();
               if (xmlHttp.overrideMimeType){
               // set type accordingly to anticipated content type
                xmlHttp.overrideMimeType('text/html');
               }
            }else if (window.ActiveXObject){ // IE
              try{
                xmlHttp = new ActiveXObject("Msxml2.XMLHTTP");
              }
             catch (e){
                    try {
                            xmlHttp = new ActiveXObject("Microsoft.XMLHTTP");
                    } catch (e) {}
                }
            }
            
            xmlHttp.onreadystatechange=function() {
                if(xmlHttp.readyState==4){
                   var result = xmlHttp.responseText.replace(/^\s*/, "").replace(/\s*$/, "");
				   if(act=='1') {
					   if(result!="Successful") {
						 document.getElementById('chktm1').style.display='none';
						 document.getElementById('chktm2').style.display='none';  
						 document.getElementById('iSend1').style.display='';
						 document.getElementById('iSend2').style.display='';
						 document.getElementById('mobileNo').focus();
					   }
					   else {
						 //document.getElementById('chktm1').style.display='none';
						 //document.getElementById('chktm2').style.display='none';  
						 //document.getElementById('iSend1').style.display='';
						 document.getElementById('iSend2').style.display='';
						 document.getElementById('mobileCode').focus();
					   }
				   }
				   else {
					   if(result!="Successful") {
						 document.getElementById('chktm1').style.display='none';
						 document.getElementById('chktm2').style.display='none';  
						 document.getElementById('iSend2').style.display='';
						 document.getElementById('iSend1').style.display='';
						 alert(result);
					   }
					   else {
							document.giving_back_form.g_name.value = '';
							document.giving_back_form.father_name.value= '';
							document.giving_back_form.g_email.value= '';
							document.giving_back_form.g_stream.value= '';
							document.giving_back_form.g_college.value= '';
							document.giving_back_form.g_batch.value= '';
							document.giving_back_form.g_phone.value= '';
							document.giving_back_form.g_verify.value= '';
						document.getElementById('chktm1').style.display='none';
						 document.getElementById('chktm2').style.display='none';  
						 document.getElementById('iSend2').style.display='';
						 document.getElementById('iSend1').style.display='';
						 
						 jQuery('.placementForm').hide();
						 jQuery(window).scrollTop(350);
						 document.getElementById('thk').style.display='';
					   }
				   }
                   return false;
                }//end if readyState==4
            }
            var params = qstr;
            var url = 'https://www.chitkara.edu.in/Mobile/ajaxCheckPlacement.php';
			xmlHttp.open("POST", url, true);
            xmlHttp.setRequestHeader("Content-Type", "application/x-www-form-urlencoded;charset=utf-8"); // set Header
            xmlHttp.send(params);
            return false;
        }
		
		function getReSend() {
		   	document.getElementById('chktm1').style.display='none';
			document.getElementById('chktm2').style.display='none';  
			document.getElementById('iSend2').style.display='';
			document.getElementById('iSend1').style.display='';
		    getGoGive(1);
			return false;
		}