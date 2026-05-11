pubcoder.projectID = pubcoder.projectID || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.id = pubcoder.project.id || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.title = pubcoder.project.title || "Momo and the Leopards";
pubcoder.page.id = pubcoder.page.id || 2023;
pubcoder.page.title = pubcoder.page.title || "Page 4";
pubcoder.page.number = pubcoder.page.number || 5;
pubcoder.page.alias = pubcoder.page.alias || "";


var ua = navigator.userAgent.toLowerCase();
var touchDownEvent;
var touchUpEvent;
var isMobile;
var aigX = 0, aigY = 0;
var askAudioPermission = false;



/*
 * 
 * Init Action Lists
 *
 * 
 */
var obj2115_onTap_activeActionGroupIndex = -1;
var obj2115_onTap_runningActionsCount = 0;
var obj2115_onTap_loopCount = 0;
var obj3151_onTap_activeActionGroupIndex = -1;
var obj3151_onTap_runningActionsCount = 0;
var obj3151_onTap_loopCount = 0;
var obj3164_onTap_activeActionGroupIndex = -1;
var obj3164_onTap_runningActionsCount = 0;
var obj3164_onTap_loopCount = 0;
var obj3176_onTap_activeActionGroupIndex = -1;
var obj3176_onTap_runningActionsCount = 0;
var obj3176_onTap_loopCount = 0;
var obj3170_onTap_activeActionGroupIndex = -1;
var obj3170_onTap_runningActionsCount = 0;
var obj3170_onTap_loopCount = 0;
var obj3158_onTap_activeActionGroupIndex = -1;
var obj3158_onTap_runningActionsCount = 0;
var obj3158_onTap_loopCount = 0;
var obj3189_onTap_activeActionGroupIndex = -1;
var obj3189_onTap_runningActionsCount = 0;
var obj3189_onTap_loopCount = 0;
var obj3185_onTap_activeActionGroupIndex = -1;
var obj3185_onTap_runningActionsCount = 0;
var obj3185_onTap_loopCount = 0;
var obj3155_onTap_activeActionGroupIndex = -1;
var obj3155_onTap_runningActionsCount = 0;
var obj3155_onTap_loopCount = 0;

/*
 * 
 * Init SCCounter
 *
 * 
 */
 

 $(window).on(PubCoder.Events.PageLoad, function(){
	window.eventObj = {};
	/*
	 * 
	 * Init SCAnimation
	 * 
	 * 
	 */
	

	/*
	 *
	 *   Init Shake
	 *
	 */
	window.addEventListener('shake', function () {
		
	}, false);
	
	/*
	 *
	 *   Init Masked Images
	 *
	 */
	 

 	/*
	 * 
	 * Init SCPhotogallery
	 * 
	 * 
	 */
	

 	/*
	 * 
	 * Init SCQuizMulti
	 * 
	 * 
	 */
	

 	/*
	 * 
	 * Init SCDrawer
	 * 
	 * 
	 */
	
    
 	/*
	 * 
	 * Init SCWPanZoom
	 * 
	 * 
	 */
	
    
 	/*
	 * 
	 * Init SCWMemoryGame
	 * 
	 * 
	 */
	

	/*
	 * 
	 * Init SCCrosswords
	 * 
	 * 
	 */
	

	/*
	 * 
	 * Init SCFillInTheGaps
	 * 
	 * 
	 */
	

	/*
	 * 
	 * Init SCTrueFalse
	 * 
	 * 
	 */
	
	
	/*
	 *
	 * Init SCMatchWordWithPicture
	 *
	 *
	 */
	

	/*
	 *
	 * Init SCEditableText
	 *
	 *
	 */
	



	if(! navigator.userAgent.match(/PubCoderHelper/i)) {
		/*
		 *
	 	 *   Action Groups
	 	 *
	 	 */
		
obj2115_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2115_onTap_activeActionGroupIndex = -1;
		$("#obj2115").trigger("obj2115_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2115) {
				console.warn("de-queueing event obj2115." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2115").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2115_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_4450();
function goToPage_4450() {
	window.obj2115_onTap_runningActionsCount = obj2115_onTap_runningActionsCount + 1;

	$("#anchor43")[0].click();
	window.obj2115_onTap_runningActionsCount = window.obj2115_onTap_runningActionsCount - 1;

if (window.obj2115_onTap_runningActionsCount < 0) {
	window.obj2115_onTap_runningActionsCount = 0;
} else if (window.obj2115_onTap_runningActionsCount == 0) {
	obj2115_onTap_actionGroup1();
}
}













































};
obj2115_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2115_onTap_activeActionGroupIndex = -1;
		$("#obj2115").trigger("obj2115_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2115) {
				console.warn("de-queueing event obj2115." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2115").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2115_onTap_activeActionGroupIndex = 1;
	














































};
obj3151_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3151_onTap_activeActionGroupIndex = -1;
		$("#obj3151").trigger("obj3151_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3151) {
				console.warn("de-queueing event obj3151." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3151").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3151_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3154();
function goToPage_3154() {
	window.obj3151_onTap_runningActionsCount = obj3151_onTap_runningActionsCount + 1;

	$("#anchor45")[0].click();
	window.obj3151_onTap_runningActionsCount = window.obj3151_onTap_runningActionsCount - 1;

if (window.obj3151_onTap_runningActionsCount < 0) {
	window.obj3151_onTap_runningActionsCount = 0;
} else if (window.obj3151_onTap_runningActionsCount == 0) {
	obj3151_onTap_actionGroup1();
}
}













































};
obj3151_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3151_onTap_activeActionGroupIndex = -1;
		$("#obj3151").trigger("obj3151_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3151) {
				console.warn("de-queueing event obj3151." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3151").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3151_onTap_activeActionGroupIndex = 1;
	














































};
obj3164_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3164_onTap_activeActionGroupIndex = -1;
		$("#obj3164").trigger("obj3164_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3164) {
				console.warn("de-queueing event obj3164." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3164").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3164_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3164 
hide_3166();
function hide_3166() {
	var selector = "#obj3164";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3164_onTap_runningActionsCount = obj3164_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3164_onTap_runningActionsCount = window.obj3164_onTap_runningActionsCount - 1;

if (window.obj3164_onTap_runningActionsCount < 0) {
	window.obj3164_onTap_runningActionsCount = 0;
} else if (window.obj3164_onTap_runningActionsCount == 0) {
	obj3164_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3166(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3164_onTap_runningActionsCount = window.obj3164_onTap_runningActionsCount - 1;

if (window.obj3164_onTap_runningActionsCount < 0) {
	window.obj3164_onTap_runningActionsCount = 0;
} else if (window.obj3164_onTap_runningActionsCount == 0) {
	obj3164_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3164_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3164_onTap_activeActionGroupIndex = -1;
		$("#obj3164").trigger("obj3164_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3164) {
				console.warn("de-queueing event obj3164." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3164").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3164_onTap_activeActionGroupIndex = 1;
	


//	action: show 
//	selector: #obj3158
(function(){
	window.obj3164_onTap_runningActionsCount = obj3164_onTap_runningActionsCount + 1;


	var selector = "#obj3158";
	if ($(selector).hasClass("SCImage")) {
		var lastIndex = $(selector).length-1;
		$(selector).each(function (index, element) {
			if ($(element).hasClass("SCImage")) {
				try {
					const img = $("img", element)[0];
					img.decode()
						.then(function() { showObject(element, index == lastIndex); })
						.catch(function(encodingError) {
							console.error(encodingError);
							showObject(element, index == lastIndex);
						});
				} catch (err) {
					showObject(element, index == lastIndex);
				}
			} else {
				showObject(element, index == lastIndex);
			}
		});
	} else {
		showObject(selector, true);
	}
	
	function showObject(element, isLast) {
		$(element).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
		var animationType = "fadeIn";
		var animationDurationMs = 0;
		var animationIterationCount = "1";
	
		if ($(element).css("display") == "block" || animationType == "" || animationDurationMs == 0) {
			setTimeout(function() {
				$(element).css("display", "block");
				if (isLast) {
					window.obj3164_onTap_runningActionsCount = window.obj3164_onTap_runningActionsCount - 1;

if (window.obj3164_onTap_runningActionsCount < 0) {
	window.obj3164_onTap_runningActionsCount = 0;
} else if (window.obj3164_onTap_runningActionsCount == 0) {
	obj3164_onTap_actionGroup2();
}
				}
				$(element).trigger('SCEventShow');
			}, 1);
			return;
		};
	
		$(element).css("animation-duration", animationDurationMs + "ms");
		$(element).css("animation-iteration-count", animationIterationCount);
	
		setTimeout(function() {
			$(element).css("display", "block");
			$(element).removeClass("animated " + animationType);
			if (isLast) {
				window.obj3164_onTap_runningActionsCount = window.obj3164_onTap_runningActionsCount - 1;

if (window.obj3164_onTap_runningActionsCount < 0) {
	window.obj3164_onTap_runningActionsCount = 0;
} else if (window.obj3164_onTap_runningActionsCount == 0) {
	obj3164_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3164_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3164_onTap_activeActionGroupIndex = -1;
		$("#obj3164").trigger("obj3164_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3164) {
				console.warn("de-queueing event obj3164." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3164").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3164_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj2115 
hide_3168();
function hide_3168() {
	var selector = "#obj2115";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3164_onTap_runningActionsCount = obj3164_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3164_onTap_runningActionsCount = window.obj3164_onTap_runningActionsCount - 1;

if (window.obj3164_onTap_runningActionsCount < 0) {
	window.obj3164_onTap_runningActionsCount = 0;
} else if (window.obj3164_onTap_runningActionsCount == 0) {
	obj3164_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3168(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3164_onTap_runningActionsCount = window.obj3164_onTap_runningActionsCount - 1;

if (window.obj3164_onTap_runningActionsCount < 0) {
	window.obj3164_onTap_runningActionsCount = 0;
} else if (window.obj3164_onTap_runningActionsCount == 0) {
	obj3164_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3164_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3164_onTap_activeActionGroupIndex = -1;
		$("#obj3164").trigger("obj3164_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3164) {
				console.warn("de-queueing event obj3164." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3164").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3164_onTap_activeActionGroupIndex = 3;
	


//	action: show 
//	selector: #obj3630
(function(){
	window.obj3164_onTap_runningActionsCount = obj3164_onTap_runningActionsCount + 1;


	var selector = "#obj3630";
	if ($(selector).hasClass("SCImage")) {
		var lastIndex = $(selector).length-1;
		$(selector).each(function (index, element) {
			if ($(element).hasClass("SCImage")) {
				try {
					const img = $("img", element)[0];
					img.decode()
						.then(function() { showObject(element, index == lastIndex); })
						.catch(function(encodingError) {
							console.error(encodingError);
							showObject(element, index == lastIndex);
						});
				} catch (err) {
					showObject(element, index == lastIndex);
				}
			} else {
				showObject(element, index == lastIndex);
			}
		});
	} else {
		showObject(selector, true);
	}
	
	function showObject(element, isLast) {
		$(element).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
		var animationType = "fadeIn";
		var animationDurationMs = 0;
		var animationIterationCount = "1";
	
		if ($(element).css("display") == "block" || animationType == "" || animationDurationMs == 0) {
			setTimeout(function() {
				$(element).css("display", "block");
				if (isLast) {
					window.obj3164_onTap_runningActionsCount = window.obj3164_onTap_runningActionsCount - 1;

if (window.obj3164_onTap_runningActionsCount < 0) {
	window.obj3164_onTap_runningActionsCount = 0;
} else if (window.obj3164_onTap_runningActionsCount == 0) {
	obj3164_onTap_actionGroup4();
}
				}
				$(element).trigger('SCEventShow');
			}, 1);
			return;
		};
	
		$(element).css("animation-duration", animationDurationMs + "ms");
		$(element).css("animation-iteration-count", animationIterationCount);
	
		setTimeout(function() {
			$(element).css("display", "block");
			$(element).removeClass("animated " + animationType);
			if (isLast) {
				window.obj3164_onTap_runningActionsCount = window.obj3164_onTap_runningActionsCount - 1;

if (window.obj3164_onTap_runningActionsCount < 0) {
	window.obj3164_onTap_runningActionsCount = 0;
} else if (window.obj3164_onTap_runningActionsCount == 0) {
	obj3164_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3164_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3164_onTap_activeActionGroupIndex = -1;
		$("#obj3164").trigger("obj3164_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3164) {
				console.warn("de-queueing event obj3164." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3164").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3164_onTap_activeActionGroupIndex = 4;
	














































};
obj3176_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3176_onTap_activeActionGroupIndex = -1;
		$("#obj3176").trigger("obj3176_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3176) {
				console.warn("de-queueing event obj3176." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3176").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3176_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj3639
(function(){
	window.obj3176_onTap_runningActionsCount = obj3176_onTap_runningActionsCount + 1;


	var selector = "#obj3639";
	if ($(selector).hasClass("SCImage")) {
		var lastIndex = $(selector).length-1;
		$(selector).each(function (index, element) {
			if ($(element).hasClass("SCImage")) {
				try {
					const img = $("img", element)[0];
					img.decode()
						.then(function() { showObject(element, index == lastIndex); })
						.catch(function(encodingError) {
							console.error(encodingError);
							showObject(element, index == lastIndex);
						});
				} catch (err) {
					showObject(element, index == lastIndex);
				}
			} else {
				showObject(element, index == lastIndex);
			}
		});
	} else {
		showObject(selector, true);
	}
	
	function showObject(element, isLast) {
		$(element).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
		var animationType = "";
		var animationDurationMs = 1000;
		var animationIterationCount = "1";
	
		if ($(element).css("display") == "block" || animationType == "" || animationDurationMs == 0) {
			setTimeout(function() {
				$(element).css("display", "block");
				if (isLast) {
					window.obj3176_onTap_runningActionsCount = window.obj3176_onTap_runningActionsCount - 1;

if (window.obj3176_onTap_runningActionsCount < 0) {
	window.obj3176_onTap_runningActionsCount = 0;
} else if (window.obj3176_onTap_runningActionsCount == 0) {
	obj3176_onTap_actionGroup1();
}
				}
				$(element).trigger('SCEventShow');
			}, 1);
			return;
		};
	
		$(element).css("animation-duration", animationDurationMs + "ms");
		$(element).css("animation-iteration-count", animationIterationCount);
	
		setTimeout(function() {
			$(element).css("display", "block");
			$(element).removeClass("animated " + animationType);
			if (isLast) {
				window.obj3176_onTap_runningActionsCount = window.obj3176_onTap_runningActionsCount - 1;

if (window.obj3176_onTap_runningActionsCount < 0) {
	window.obj3176_onTap_runningActionsCount = 0;
} else if (window.obj3176_onTap_runningActionsCount == 0) {
	obj3176_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3176_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3176_onTap_activeActionGroupIndex = -1;
		$("#obj3176").trigger("obj3176_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3176) {
				console.warn("de-queueing event obj3176." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3176").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3176_onTap_activeActionGroupIndex = 1;
	







//	action: playMovie
//	target: obj3639 
playMovie_3179();
function playMovie_3179() {
	window.obj3176_onTap_runningActionsCount = obj3176_onTap_runningActionsCount + 1;

	var myVideo = $("#obj3639")[0];
	var playFromBeginning = true;
	var waitForCompletion = false;
	var doFullscreen = false;
	if (playFromBeginning) myVideo.currentTime = 0;
	myVideo.play();
	try {
		if (doFullscreen) {
			function scheduleFullscreen(msec, tries) {
				if (typeof(tries) === "undefined") {
					tries = 1;
				} else if (tries > 5) return;

				var fn;
				if (myVideo.requestFullscreen) {
					console.warn("requestFullscreen;");
					fn = myVideo.requestFullscreen;
				} else if (myVideo.mozRequestFullScreen) {
					console.warn("mozRequestFullScreen;");
					fn = myVideo.mozRequestFullScreen;
				} else if (myVideo.webkitRequestFullscreen) {
					console.warn("webkitRequestFullscreen;");
					fn = myVideo.webkitRequestFullscreen;
				} else if (myVideo.msRequestFullscreen) {
					console.warn("msRequestFullscreen;");
					fn = myVideo.msRequestFullscreen;
				} else if (myVideo.webkitEnterFullscreen) {
					console.warn("webkitEnterFullscreen");
					fn = myVideo.webkitEnterFullscreen
				} else {
					console.warn("no fullscreen support");
					return;
				}
				if (fn == myVideo.webkitEnterFullscreen) {
					try {
						fn.call(myVideo);
					} catch (error) {
						scheduleFullscreen(1000, tries++);
					}
				} else {
					fn.call(myVideo).catch(function (err) { scheduleFullscreen(1000, tries++); });
				}
			}
			scheduleFullscreen(0);
		}
	} catch (error) {
		// do nothing, just don't go fullscreen
	}
	if (waitForCompletion) {
		var actionEnded = function() {
			this.removeEventListener('pause',arguments.callee,false);
			this.removeEventListener('ended',arguments.callee,false);
		    window.obj3176_onTap_runningActionsCount = window.obj3176_onTap_runningActionsCount - 1;

if (window.obj3176_onTap_runningActionsCount < 0) {
	window.obj3176_onTap_runningActionsCount = 0;
} else if (window.obj3176_onTap_runningActionsCount == 0) {
	obj3176_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj3176_onTap_runningActionsCount = window.obj3176_onTap_runningActionsCount - 1;

if (window.obj3176_onTap_runningActionsCount < 0) {
	window.obj3176_onTap_runningActionsCount = 0;
} else if (window.obj3176_onTap_runningActionsCount == 0) {
	obj3176_onTap_actionGroup2();
}
	}
}






































};
obj3176_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3176_onTap_activeActionGroupIndex = -1;
		$("#obj3176").trigger("obj3176_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3176) {
				console.warn("de-queueing event obj3176." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3176").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3176_onTap_activeActionGroupIndex = 2;
	


//	action: show 
//	selector: #obj3170
(function(){
	window.obj3176_onTap_runningActionsCount = obj3176_onTap_runningActionsCount + 1;


	var selector = "#obj3170";
	if ($(selector).hasClass("SCImage")) {
		var lastIndex = $(selector).length-1;
		$(selector).each(function (index, element) {
			if ($(element).hasClass("SCImage")) {
				try {
					const img = $("img", element)[0];
					img.decode()
						.then(function() { showObject(element, index == lastIndex); })
						.catch(function(encodingError) {
							console.error(encodingError);
							showObject(element, index == lastIndex);
						});
				} catch (err) {
					showObject(element, index == lastIndex);
				}
			} else {
				showObject(element, index == lastIndex);
			}
		});
	} else {
		showObject(selector, true);
	}
	
	function showObject(element, isLast) {
		$(element).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
		var animationType = "";
		var animationDurationMs = 1000;
		var animationIterationCount = "1";
	
		if ($(element).css("display") == "block" || animationType == "" || animationDurationMs == 0) {
			setTimeout(function() {
				$(element).css("display", "block");
				if (isLast) {
					window.obj3176_onTap_runningActionsCount = window.obj3176_onTap_runningActionsCount - 1;

if (window.obj3176_onTap_runningActionsCount < 0) {
	window.obj3176_onTap_runningActionsCount = 0;
} else if (window.obj3176_onTap_runningActionsCount == 0) {
	obj3176_onTap_actionGroup3();
}
				}
				$(element).trigger('SCEventShow');
			}, 1);
			return;
		};
	
		$(element).css("animation-duration", animationDurationMs + "ms");
		$(element).css("animation-iteration-count", animationIterationCount);
	
		setTimeout(function() {
			$(element).css("display", "block");
			$(element).removeClass("animated " + animationType);
			if (isLast) {
				window.obj3176_onTap_runningActionsCount = window.obj3176_onTap_runningActionsCount - 1;

if (window.obj3176_onTap_runningActionsCount < 0) {
	window.obj3176_onTap_runningActionsCount = 0;
} else if (window.obj3176_onTap_runningActionsCount == 0) {
	obj3176_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3176_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3176_onTap_activeActionGroupIndex = -1;
		$("#obj3176").trigger("obj3176_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3176) {
				console.warn("de-queueing event obj3176." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3176").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3176_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj3176 
hide_3181();
function hide_3181() {
	var selector = "#obj3176";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3176_onTap_runningActionsCount = obj3176_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3176_onTap_runningActionsCount = window.obj3176_onTap_runningActionsCount - 1;

if (window.obj3176_onTap_runningActionsCount < 0) {
	window.obj3176_onTap_runningActionsCount = 0;
} else if (window.obj3176_onTap_runningActionsCount == 0) {
	obj3176_onTap_actionGroup4();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3181(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3176_onTap_runningActionsCount = window.obj3176_onTap_runningActionsCount - 1;

if (window.obj3176_onTap_runningActionsCount < 0) {
	window.obj3176_onTap_runningActionsCount = 0;
} else if (window.obj3176_onTap_runningActionsCount == 0) {
	obj3176_onTap_actionGroup4();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3176_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3176_onTap_activeActionGroupIndex = -1;
		$("#obj3176").trigger("obj3176_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3176) {
				console.warn("de-queueing event obj3176." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3176").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3176_onTap_activeActionGroupIndex = 4;
	














































};
obj3170_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3170_onTap_activeActionGroupIndex = -1;
		$("#obj3170").trigger("obj3170_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3170) {
				console.warn("de-queueing event obj3170." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3170").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3170_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj3176
(function(){
	window.obj3170_onTap_runningActionsCount = obj3170_onTap_runningActionsCount + 1;


	var selector = "#obj3176";
	if ($(selector).hasClass("SCImage")) {
		var lastIndex = $(selector).length-1;
		$(selector).each(function (index, element) {
			if ($(element).hasClass("SCImage")) {
				try {
					const img = $("img", element)[0];
					img.decode()
						.then(function() { showObject(element, index == lastIndex); })
						.catch(function(encodingError) {
							console.error(encodingError);
							showObject(element, index == lastIndex);
						});
				} catch (err) {
					showObject(element, index == lastIndex);
				}
			} else {
				showObject(element, index == lastIndex);
			}
		});
	} else {
		showObject(selector, true);
	}
	
	function showObject(element, isLast) {
		$(element).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
		var animationType = "";
		var animationDurationMs = 1000;
		var animationIterationCount = "1";
	
		if ($(element).css("display") == "block" || animationType == "" || animationDurationMs == 0) {
			setTimeout(function() {
				$(element).css("display", "block");
				if (isLast) {
					window.obj3170_onTap_runningActionsCount = window.obj3170_onTap_runningActionsCount - 1;

if (window.obj3170_onTap_runningActionsCount < 0) {
	window.obj3170_onTap_runningActionsCount = 0;
} else if (window.obj3170_onTap_runningActionsCount == 0) {
	obj3170_onTap_actionGroup1();
}
				}
				$(element).trigger('SCEventShow');
			}, 1);
			return;
		};
	
		$(element).css("animation-duration", animationDurationMs + "ms");
		$(element).css("animation-iteration-count", animationIterationCount);
	
		setTimeout(function() {
			$(element).css("display", "block");
			$(element).removeClass("animated " + animationType);
			if (isLast) {
				window.obj3170_onTap_runningActionsCount = window.obj3170_onTap_runningActionsCount - 1;

if (window.obj3170_onTap_runningActionsCount < 0) {
	window.obj3170_onTap_runningActionsCount = 0;
} else if (window.obj3170_onTap_runningActionsCount == 0) {
	obj3170_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3170_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3170_onTap_activeActionGroupIndex = -1;
		$("#obj3170").trigger("obj3170_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3170) {
				console.warn("de-queueing event obj3170." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3170").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3170_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj3170 
hide_3173();
function hide_3173() {
	var selector = "#obj3170";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3170_onTap_runningActionsCount = obj3170_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3170_onTap_runningActionsCount = window.obj3170_onTap_runningActionsCount - 1;

if (window.obj3170_onTap_runningActionsCount < 0) {
	window.obj3170_onTap_runningActionsCount = 0;
} else if (window.obj3170_onTap_runningActionsCount == 0) {
	obj3170_onTap_actionGroup2();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3173(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3170_onTap_runningActionsCount = window.obj3170_onTap_runningActionsCount - 1;

if (window.obj3170_onTap_runningActionsCount < 0) {
	window.obj3170_onTap_runningActionsCount = 0;
} else if (window.obj3170_onTap_runningActionsCount == 0) {
	obj3170_onTap_actionGroup2();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3170_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3170_onTap_activeActionGroupIndex = -1;
		$("#obj3170").trigger("obj3170_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3170) {
				console.warn("de-queueing event obj3170." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3170").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3170_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj3639 
hide_3174();
function hide_3174() {
	var selector = "#obj3639";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3170_onTap_runningActionsCount = obj3170_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3170_onTap_runningActionsCount = window.obj3170_onTap_runningActionsCount - 1;

if (window.obj3170_onTap_runningActionsCount < 0) {
	window.obj3170_onTap_runningActionsCount = 0;
} else if (window.obj3170_onTap_runningActionsCount == 0) {
	obj3170_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3174(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3170_onTap_runningActionsCount = window.obj3170_onTap_runningActionsCount - 1;

if (window.obj3170_onTap_runningActionsCount < 0) {
	window.obj3170_onTap_runningActionsCount = 0;
} else if (window.obj3170_onTap_runningActionsCount == 0) {
	obj3170_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}







//	action: stopMovie 
//	target: obj3639 
stopMovie_3175();
function stopMovie_3175() {
	window.obj3170_onTap_runningActionsCount = obj3170_onTap_runningActionsCount + 1;

	var myVideo = $("#obj3639")[0];
	myVideo.pause();
	window.obj3170_onTap_runningActionsCount = window.obj3170_onTap_runningActionsCount - 1;

if (window.obj3170_onTap_runningActionsCount < 0) {
	window.obj3170_onTap_runningActionsCount = 0;
} else if (window.obj3170_onTap_runningActionsCount == 0) {
	obj3170_onTap_actionGroup3();
}
}




































};
obj3170_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3170_onTap_activeActionGroupIndex = -1;
		$("#obj3170").trigger("obj3170_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3170) {
				console.warn("de-queueing event obj3170." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3170").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3170_onTap_activeActionGroupIndex = 3;
	














































};
obj3158_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3158_onTap_activeActionGroupIndex = -1;
		$("#obj3158").trigger("obj3158_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3158) {
				console.warn("de-queueing event obj3158." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3158").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3158_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3158 
hide_3160();
function hide_3160() {
	var selector = "#obj3158";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3158_onTap_runningActionsCount = obj3158_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3158_onTap_runningActionsCount = window.obj3158_onTap_runningActionsCount - 1;

if (window.obj3158_onTap_runningActionsCount < 0) {
	window.obj3158_onTap_runningActionsCount = 0;
} else if (window.obj3158_onTap_runningActionsCount == 0) {
	obj3158_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3160(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3158_onTap_runningActionsCount = window.obj3158_onTap_runningActionsCount - 1;

if (window.obj3158_onTap_runningActionsCount < 0) {
	window.obj3158_onTap_runningActionsCount = 0;
} else if (window.obj3158_onTap_runningActionsCount == 0) {
	obj3158_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: hide
//	selector: obj#obj3630 
hide_3162();
function hide_3162() {
	var selector = "#obj3630";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3158_onTap_runningActionsCount = obj3158_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3158_onTap_runningActionsCount = window.obj3158_onTap_runningActionsCount - 1;

if (window.obj3158_onTap_runningActionsCount < 0) {
	window.obj3158_onTap_runningActionsCount = 0;
} else if (window.obj3158_onTap_runningActionsCount == 0) {
	obj3158_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3162(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3158_onTap_runningActionsCount = window.obj3158_onTap_runningActionsCount - 1;

if (window.obj3158_onTap_runningActionsCount < 0) {
	window.obj3158_onTap_runningActionsCount = 0;
} else if (window.obj3158_onTap_runningActionsCount == 0) {
	obj3158_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: show 
//	selector: #obj3164
(function(){
	window.obj3158_onTap_runningActionsCount = obj3158_onTap_runningActionsCount + 1;


	var selector = "#obj3164";
	if ($(selector).hasClass("SCImage")) {
		var lastIndex = $(selector).length-1;
		$(selector).each(function (index, element) {
			if ($(element).hasClass("SCImage")) {
				try {
					const img = $("img", element)[0];
					img.decode()
						.then(function() { showObject(element, index == lastIndex); })
						.catch(function(encodingError) {
							console.error(encodingError);
							showObject(element, index == lastIndex);
						});
				} catch (err) {
					showObject(element, index == lastIndex);
				}
			} else {
				showObject(element, index == lastIndex);
			}
		});
	} else {
		showObject(selector, true);
	}
	
	function showObject(element, isLast) {
		$(element).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
		var animationType = "fadeIn";
		var animationDurationMs = 0;
		var animationIterationCount = "1";
	
		if ($(element).css("display") == "block" || animationType == "" || animationDurationMs == 0) {
			setTimeout(function() {
				$(element).css("display", "block");
				if (isLast) {
					window.obj3158_onTap_runningActionsCount = window.obj3158_onTap_runningActionsCount - 1;

if (window.obj3158_onTap_runningActionsCount < 0) {
	window.obj3158_onTap_runningActionsCount = 0;
} else if (window.obj3158_onTap_runningActionsCount == 0) {
	obj3158_onTap_actionGroup1();
}
				}
				$(element).trigger('SCEventShow');
			}, 1);
			return;
		};
	
		$(element).css("animation-duration", animationDurationMs + "ms");
		$(element).css("animation-iteration-count", animationIterationCount);
	
		setTimeout(function() {
			$(element).css("display", "block");
			$(element).removeClass("animated " + animationType);
			if (isLast) {
				window.obj3158_onTap_runningActionsCount = window.obj3158_onTap_runningActionsCount - 1;

if (window.obj3158_onTap_runningActionsCount < 0) {
	window.obj3158_onTap_runningActionsCount = 0;
} else if (window.obj3158_onTap_runningActionsCount == 0) {
	obj3158_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3158_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3158_onTap_activeActionGroupIndex = -1;
		$("#obj3158").trigger("obj3158_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3158) {
				console.warn("de-queueing event obj3158." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3158").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3158_onTap_activeActionGroupIndex = 1;
	


//	action: show 
//	selector: #obj2115
(function(){
	window.obj3158_onTap_runningActionsCount = obj3158_onTap_runningActionsCount + 1;


	var selector = "#obj2115";
	if ($(selector).hasClass("SCImage")) {
		var lastIndex = $(selector).length-1;
		$(selector).each(function (index, element) {
			if ($(element).hasClass("SCImage")) {
				try {
					const img = $("img", element)[0];
					img.decode()
						.then(function() { showObject(element, index == lastIndex); })
						.catch(function(encodingError) {
							console.error(encodingError);
							showObject(element, index == lastIndex);
						});
				} catch (err) {
					showObject(element, index == lastIndex);
				}
			} else {
				showObject(element, index == lastIndex);
			}
		});
	} else {
		showObject(selector, true);
	}
	
	function showObject(element, isLast) {
		$(element).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
		var animationType = "fadeIn";
		var animationDurationMs = 0;
		var animationIterationCount = "1";
	
		if ($(element).css("display") == "block" || animationType == "" || animationDurationMs == 0) {
			setTimeout(function() {
				$(element).css("display", "block");
				if (isLast) {
					window.obj3158_onTap_runningActionsCount = window.obj3158_onTap_runningActionsCount - 1;

if (window.obj3158_onTap_runningActionsCount < 0) {
	window.obj3158_onTap_runningActionsCount = 0;
} else if (window.obj3158_onTap_runningActionsCount == 0) {
	obj3158_onTap_actionGroup2();
}
				}
				$(element).trigger('SCEventShow');
			}, 1);
			return;
		};
	
		$(element).css("animation-duration", animationDurationMs + "ms");
		$(element).css("animation-iteration-count", animationIterationCount);
	
		setTimeout(function() {
			$(element).css("display", "block");
			$(element).removeClass("animated " + animationType);
			if (isLast) {
				window.obj3158_onTap_runningActionsCount = window.obj3158_onTap_runningActionsCount - 1;

if (window.obj3158_onTap_runningActionsCount < 0) {
	window.obj3158_onTap_runningActionsCount = 0;
} else if (window.obj3158_onTap_runningActionsCount == 0) {
	obj3158_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3158_onTap_actionGroup2 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3158_onTap_activeActionGroupIndex = -1;
		$("#obj3158").trigger("obj3158_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3158) {
				console.warn("de-queueing event obj3158." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3158").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3158_onTap_activeActionGroupIndex = 2;
	














































};
obj3189_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3189_onTap_activeActionGroupIndex = -1;
		$("#obj3189").trigger("obj3189_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3189) {
				console.warn("de-queueing event obj3189." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3189").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3189_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3191();
function goToPage_3191() {
	window.obj3189_onTap_runningActionsCount = obj3189_onTap_runningActionsCount + 1;

	$("#anchor46")[0].click();
	window.obj3189_onTap_runningActionsCount = window.obj3189_onTap_runningActionsCount - 1;

if (window.obj3189_onTap_runningActionsCount < 0) {
	window.obj3189_onTap_runningActionsCount = 0;
} else if (window.obj3189_onTap_runningActionsCount == 0) {
	obj3189_onTap_actionGroup1();
}
}













































};
obj3189_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3189_onTap_activeActionGroupIndex = -1;
		$("#obj3189").trigger("obj3189_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3189) {
				console.warn("de-queueing event obj3189." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3189").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3189_onTap_activeActionGroupIndex = 1;
	














































};
obj3185_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3185_onTap_activeActionGroupIndex = -1;
		$("#obj3185").trigger("obj3185_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3185) {
				console.warn("de-queueing event obj3185." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3185").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3185_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3188();
function goToPage_3188() {
	window.obj3185_onTap_runningActionsCount = obj3185_onTap_runningActionsCount + 1;

	$("#anchor47")[0].click();
	window.obj3185_onTap_runningActionsCount = window.obj3185_onTap_runningActionsCount - 1;

if (window.obj3185_onTap_runningActionsCount < 0) {
	window.obj3185_onTap_runningActionsCount = 0;
} else if (window.obj3185_onTap_runningActionsCount == 0) {
	obj3185_onTap_actionGroup1();
}
}













































};
obj3185_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3185_onTap_activeActionGroupIndex = -1;
		$("#obj3185").trigger("obj3185_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3185) {
				console.warn("de-queueing event obj3185." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3185").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3185_onTap_activeActionGroupIndex = 1;
	














































};
obj3155_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3155_onTap_activeActionGroupIndex = -1;
		$("#obj3155").trigger("obj3155_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3155) {
				console.warn("de-queueing event obj3155." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3155").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3155_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3157();
function goToPage_3157() {
	window.obj3155_onTap_runningActionsCount = obj3155_onTap_runningActionsCount + 1;

	$("#anchor48")[0].click();
	window.obj3155_onTap_runningActionsCount = window.obj3155_onTap_runningActionsCount - 1;

if (window.obj3155_onTap_runningActionsCount < 0) {
	window.obj3155_onTap_runningActionsCount = 0;
} else if (window.obj3155_onTap_runningActionsCount == 0) {
	obj3155_onTap_actionGroup1();
}
}













































};
obj3155_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3155_onTap_activeActionGroupIndex = -1;
		$("#obj3155").trigger("obj3155_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3155) {
				console.warn("de-queueing event obj3155." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3155").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3155_onTap_activeActionGroupIndex = 1;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		






























































/*
 *
 *   obj2115: Event Touch Down
 *
 */

$("#obj2115").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj2115_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2115_onTap is still running");
	return;
}
var obj2115_onTap_runningActionsCount = 0;
var obj2115_onTap_loopCount = 0;
obj2115_onTap_actionGroup0();
});

















































































































/*
 *
 *   obj3151: Event Touch Down
 *
 */

$("#obj3151").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3151_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3151_onTap is still running");
	return;
}
var obj3151_onTap_runningActionsCount = 0;
var obj3151_onTap_loopCount = 0;
obj3151_onTap_actionGroup0();
});


















/*
 *
 *   obj3164: Event Touch Down
 *
 */

$("#obj3164").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3164_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3164_onTap is still running");
	return;
}
var obj3164_onTap_runningActionsCount = 0;
var obj3164_onTap_loopCount = 0;
obj3164_onTap_actionGroup0();
});





































/*
 *
 *   obj3176: Event Touch Down
 *
 */

$("#obj3176").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3176_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3176_onTap is still running");
	return;
}
var obj3176_onTap_runningActionsCount = 0;
var obj3176_onTap_loopCount = 0;
obj3176_onTap_actionGroup0();
});


















/*
 *
 *   obj3170: Event Touch Down
 *
 */

$("#obj3170").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3170_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3170_onTap is still running");
	return;
}
var obj3170_onTap_runningActionsCount = 0;
var obj3170_onTap_loopCount = 0;
obj3170_onTap_actionGroup0();
});


















/*
 *
 *   obj3158: Event Touch Down
 *
 */

$("#obj3158").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3158_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3158_onTap is still running");
	return;
}
var obj3158_onTap_runningActionsCount = 0;
var obj3158_onTap_loopCount = 0;
obj3158_onTap_actionGroup0();
});


















/*
 *
 *   obj3189: Event Touch Down
 *
 */

$("#obj3189").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3189_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3189_onTap is still running");
	return;
}
var obj3189_onTap_runningActionsCount = 0;
var obj3189_onTap_loopCount = 0;
obj3189_onTap_actionGroup0();
});


















/*
 *
 *   obj3185: Event Touch Down
 *
 */

$("#obj3185").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3185_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3185_onTap is still running");
	return;
}
var obj3185_onTap_runningActionsCount = 0;
var obj3185_onTap_loopCount = 0;
obj3185_onTap_actionGroup0();
});


















/*
 *
 *   obj3155: Event Touch Down
 *
 */

$("#obj3155").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3155_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3155_onTap is still running");
	return;
}
var obj3155_onTap_runningActionsCount = 0;
var obj3155_onTap_loopCount = 0;
obj3155_onTap_actionGroup0();
});














		
		
		/*
		 *
	 	 *  Page is ready to be played
	 	 *
	 	 */
		XPUB.ready();
	 }
});

$(window).on(pubcoder.events.pagePlay, function() {
	$(window).trigger(pubcoder.events.pageReady);
	if (pubcoder.isInteractionObserverSupported) {
		var ob = new IntersectionObserver(function(entries) {
			$(entries).each(function (index, entry) {
				if (entry.isIntersecting) {
					$(entry.target).trigger(pubcoder.events.appear);
				} else {
					$(entry.target).trigger(pubcoder.events.disappear);
				}
			});
		}, {
			root: null,
			rootMargin: "0px",
			threshold: 0
		});
		$(".SCView").each(function (i, el) {
			ob.observe(el);
		});	
	}
	
$("#obj2977").trigger('SCEventShow');
$("#obj2058").trigger('SCEventShow');
$("#obj2060").trigger('SCEventShow');
$("#obj2115").trigger('SCEventShow');
$("#obj2062").trigger('SCEventShow');
$("#obj2064").trigger('SCEventShow');
$("#obj3192").trigger('SCEventShow');
$("#obj3151").trigger('SCEventShow');
$("#obj3164").trigger('SCEventShow');
$("#obj3182").trigger('SCEventShow');
$("#obj3176").trigger('SCEventShow');
$("#obj3189").trigger('SCEventShow');
$("#obj3185").trigger('SCEventShow');
$("#obj3155").trigger('SCEventShow');
	

});