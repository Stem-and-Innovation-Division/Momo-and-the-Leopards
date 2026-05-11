pubcoder.projectID = pubcoder.projectID || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.id = pubcoder.project.id || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.title = pubcoder.project.title || "Momo and the Leopards";
pubcoder.page.id = pubcoder.page.id || 2407;
pubcoder.page.title = pubcoder.page.title || "Page 12";
pubcoder.page.number = pubcoder.page.number || 13;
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
var obj3495_onTap_activeActionGroupIndex = -1;
var obj3495_onTap_runningActionsCount = 0;
var obj3495_onTap_loopCount = 0;
var obj3508_onTap_activeActionGroupIndex = -1;
var obj3508_onTap_runningActionsCount = 0;
var obj3508_onTap_loopCount = 0;
var obj3520_onTap_activeActionGroupIndex = -1;
var obj3520_onTap_runningActionsCount = 0;
var obj3520_onTap_loopCount = 0;
var obj3514_onTap_activeActionGroupIndex = -1;
var obj3514_onTap_runningActionsCount = 0;
var obj3514_onTap_loopCount = 0;
var obj3502_onTap_activeActionGroupIndex = -1;
var obj3502_onTap_runningActionsCount = 0;
var obj3502_onTap_loopCount = 0;
var obj3533_onTap_activeActionGroupIndex = -1;
var obj3533_onTap_runningActionsCount = 0;
var obj3533_onTap_loopCount = 0;
var obj3529_onTap_activeActionGroupIndex = -1;
var obj3529_onTap_runningActionsCount = 0;
var obj3529_onTap_loopCount = 0;
var obj3499_onTap_activeActionGroupIndex = -1;
var obj3499_onTap_runningActionsCount = 0;
var obj3499_onTap_loopCount = 0;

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
		
obj3495_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3495_onTap_activeActionGroupIndex = -1;
		$("#obj3495").trigger("obj3495_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3495) {
				console.warn("de-queueing event obj3495." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3495").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3495_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3498();
function goToPage_3498() {
	window.obj3495_onTap_runningActionsCount = obj3495_onTap_runningActionsCount + 1;

	$("#anchor101")[0].click();
	window.obj3495_onTap_runningActionsCount = window.obj3495_onTap_runningActionsCount - 1;

if (window.obj3495_onTap_runningActionsCount < 0) {
	window.obj3495_onTap_runningActionsCount = 0;
} else if (window.obj3495_onTap_runningActionsCount == 0) {
	obj3495_onTap_actionGroup1();
}
}













































};
obj3495_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3495_onTap_activeActionGroupIndex = -1;
		$("#obj3495").trigger("obj3495_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3495) {
				console.warn("de-queueing event obj3495." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3495").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3495_onTap_activeActionGroupIndex = 1;
	














































};
obj3508_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3508_onTap_activeActionGroupIndex = -1;
		$("#obj3508").trigger("obj3508_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3508) {
				console.warn("de-queueing event obj3508." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3508").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3508_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3508 
hide_3510();
function hide_3510() {
	var selector = "#obj3508";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3508_onTap_runningActionsCount = obj3508_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3508_onTap_runningActionsCount = window.obj3508_onTap_runningActionsCount - 1;

if (window.obj3508_onTap_runningActionsCount < 0) {
	window.obj3508_onTap_runningActionsCount = 0;
} else if (window.obj3508_onTap_runningActionsCount == 0) {
	obj3508_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3510(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3508_onTap_runningActionsCount = window.obj3508_onTap_runningActionsCount - 1;

if (window.obj3508_onTap_runningActionsCount < 0) {
	window.obj3508_onTap_runningActionsCount = 0;
} else if (window.obj3508_onTap_runningActionsCount == 0) {
	obj3508_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3508_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3508_onTap_activeActionGroupIndex = -1;
		$("#obj3508").trigger("obj3508_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3508) {
				console.warn("de-queueing event obj3508." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3508").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3508_onTap_activeActionGroupIndex = 1;
	


//	action: show 
//	selector: #obj3502
(function(){
	window.obj3508_onTap_runningActionsCount = obj3508_onTap_runningActionsCount + 1;


	var selector = "#obj3502";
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
					window.obj3508_onTap_runningActionsCount = window.obj3508_onTap_runningActionsCount - 1;

if (window.obj3508_onTap_runningActionsCount < 0) {
	window.obj3508_onTap_runningActionsCount = 0;
} else if (window.obj3508_onTap_runningActionsCount == 0) {
	obj3508_onTap_actionGroup2();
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
				window.obj3508_onTap_runningActionsCount = window.obj3508_onTap_runningActionsCount - 1;

if (window.obj3508_onTap_runningActionsCount < 0) {
	window.obj3508_onTap_runningActionsCount = 0;
} else if (window.obj3508_onTap_runningActionsCount == 0) {
	obj3508_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3508_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3508_onTap_activeActionGroupIndex = -1;
		$("#obj3508").trigger("obj3508_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3508) {
				console.warn("de-queueing event obj3508." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3508").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3508_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj2499 
hide_3512();
function hide_3512() {
	var selector = "#obj2499";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3508_onTap_runningActionsCount = obj3508_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3508_onTap_runningActionsCount = window.obj3508_onTap_runningActionsCount - 1;

if (window.obj3508_onTap_runningActionsCount < 0) {
	window.obj3508_onTap_runningActionsCount = 0;
} else if (window.obj3508_onTap_runningActionsCount == 0) {
	obj3508_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3512(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3508_onTap_runningActionsCount = window.obj3508_onTap_runningActionsCount - 1;

if (window.obj3508_onTap_runningActionsCount < 0) {
	window.obj3508_onTap_runningActionsCount = 0;
} else if (window.obj3508_onTap_runningActionsCount == 0) {
	obj3508_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3508_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3508_onTap_activeActionGroupIndex = -1;
		$("#obj3508").trigger("obj3508_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3508) {
				console.warn("de-queueing event obj3508." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3508").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3508_onTap_activeActionGroupIndex = 3;
	


//	action: show 
//	selector: #obj3668
(function(){
	window.obj3508_onTap_runningActionsCount = obj3508_onTap_runningActionsCount + 1;


	var selector = "#obj3668";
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
					window.obj3508_onTap_runningActionsCount = window.obj3508_onTap_runningActionsCount - 1;

if (window.obj3508_onTap_runningActionsCount < 0) {
	window.obj3508_onTap_runningActionsCount = 0;
} else if (window.obj3508_onTap_runningActionsCount == 0) {
	obj3508_onTap_actionGroup4();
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
				window.obj3508_onTap_runningActionsCount = window.obj3508_onTap_runningActionsCount - 1;

if (window.obj3508_onTap_runningActionsCount < 0) {
	window.obj3508_onTap_runningActionsCount = 0;
} else if (window.obj3508_onTap_runningActionsCount == 0) {
	obj3508_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3508_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3508_onTap_activeActionGroupIndex = -1;
		$("#obj3508").trigger("obj3508_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3508) {
				console.warn("de-queueing event obj3508." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3508").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3508_onTap_activeActionGroupIndex = 4;
	














































};
obj3520_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3520_onTap_activeActionGroupIndex = -1;
		$("#obj3520").trigger("obj3520_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3520) {
				console.warn("de-queueing event obj3520." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3520").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3520_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj3693
(function(){
	window.obj3520_onTap_runningActionsCount = obj3520_onTap_runningActionsCount + 1;


	var selector = "#obj3693";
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
					window.obj3520_onTap_runningActionsCount = window.obj3520_onTap_runningActionsCount - 1;

if (window.obj3520_onTap_runningActionsCount < 0) {
	window.obj3520_onTap_runningActionsCount = 0;
} else if (window.obj3520_onTap_runningActionsCount == 0) {
	obj3520_onTap_actionGroup1();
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
				window.obj3520_onTap_runningActionsCount = window.obj3520_onTap_runningActionsCount - 1;

if (window.obj3520_onTap_runningActionsCount < 0) {
	window.obj3520_onTap_runningActionsCount = 0;
} else if (window.obj3520_onTap_runningActionsCount == 0) {
	obj3520_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3520_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3520_onTap_activeActionGroupIndex = -1;
		$("#obj3520").trigger("obj3520_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3520) {
				console.warn("de-queueing event obj3520." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3520").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3520_onTap_activeActionGroupIndex = 1;
	







//	action: playMovie
//	target: obj3693 
playMovie_3523();
function playMovie_3523() {
	window.obj3520_onTap_runningActionsCount = obj3520_onTap_runningActionsCount + 1;

	var myVideo = $("#obj3693")[0];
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
		    window.obj3520_onTap_runningActionsCount = window.obj3520_onTap_runningActionsCount - 1;

if (window.obj3520_onTap_runningActionsCount < 0) {
	window.obj3520_onTap_runningActionsCount = 0;
} else if (window.obj3520_onTap_runningActionsCount == 0) {
	obj3520_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj3520_onTap_runningActionsCount = window.obj3520_onTap_runningActionsCount - 1;

if (window.obj3520_onTap_runningActionsCount < 0) {
	window.obj3520_onTap_runningActionsCount = 0;
} else if (window.obj3520_onTap_runningActionsCount == 0) {
	obj3520_onTap_actionGroup2();
}
	}
}






































};
obj3520_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3520_onTap_activeActionGroupIndex = -1;
		$("#obj3520").trigger("obj3520_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3520) {
				console.warn("de-queueing event obj3520." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3520").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3520_onTap_activeActionGroupIndex = 2;
	


//	action: show 
//	selector: #obj3514
(function(){
	window.obj3520_onTap_runningActionsCount = obj3520_onTap_runningActionsCount + 1;


	var selector = "#obj3514";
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
					window.obj3520_onTap_runningActionsCount = window.obj3520_onTap_runningActionsCount - 1;

if (window.obj3520_onTap_runningActionsCount < 0) {
	window.obj3520_onTap_runningActionsCount = 0;
} else if (window.obj3520_onTap_runningActionsCount == 0) {
	obj3520_onTap_actionGroup3();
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
				window.obj3520_onTap_runningActionsCount = window.obj3520_onTap_runningActionsCount - 1;

if (window.obj3520_onTap_runningActionsCount < 0) {
	window.obj3520_onTap_runningActionsCount = 0;
} else if (window.obj3520_onTap_runningActionsCount == 0) {
	obj3520_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3520_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3520_onTap_activeActionGroupIndex = -1;
		$("#obj3520").trigger("obj3520_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3520) {
				console.warn("de-queueing event obj3520." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3520").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3520_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj3520 
hide_3525();
function hide_3525() {
	var selector = "#obj3520";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3520_onTap_runningActionsCount = obj3520_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3520_onTap_runningActionsCount = window.obj3520_onTap_runningActionsCount - 1;

if (window.obj3520_onTap_runningActionsCount < 0) {
	window.obj3520_onTap_runningActionsCount = 0;
} else if (window.obj3520_onTap_runningActionsCount == 0) {
	obj3520_onTap_actionGroup4();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3525(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3520_onTap_runningActionsCount = window.obj3520_onTap_runningActionsCount - 1;

if (window.obj3520_onTap_runningActionsCount < 0) {
	window.obj3520_onTap_runningActionsCount = 0;
} else if (window.obj3520_onTap_runningActionsCount == 0) {
	obj3520_onTap_actionGroup4();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3520_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3520_onTap_activeActionGroupIndex = -1;
		$("#obj3520").trigger("obj3520_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3520) {
				console.warn("de-queueing event obj3520." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3520").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3520_onTap_activeActionGroupIndex = 4;
	














































};
obj3514_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3514_onTap_activeActionGroupIndex = -1;
		$("#obj3514").trigger("obj3514_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3514) {
				console.warn("de-queueing event obj3514." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3514").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3514_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj3520
(function(){
	window.obj3514_onTap_runningActionsCount = obj3514_onTap_runningActionsCount + 1;


	var selector = "#obj3520";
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
					window.obj3514_onTap_runningActionsCount = window.obj3514_onTap_runningActionsCount - 1;

if (window.obj3514_onTap_runningActionsCount < 0) {
	window.obj3514_onTap_runningActionsCount = 0;
} else if (window.obj3514_onTap_runningActionsCount == 0) {
	obj3514_onTap_actionGroup1();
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
				window.obj3514_onTap_runningActionsCount = window.obj3514_onTap_runningActionsCount - 1;

if (window.obj3514_onTap_runningActionsCount < 0) {
	window.obj3514_onTap_runningActionsCount = 0;
} else if (window.obj3514_onTap_runningActionsCount == 0) {
	obj3514_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3514_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3514_onTap_activeActionGroupIndex = -1;
		$("#obj3514").trigger("obj3514_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3514) {
				console.warn("de-queueing event obj3514." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3514").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3514_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj3514 
hide_3517();
function hide_3517() {
	var selector = "#obj3514";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3514_onTap_runningActionsCount = obj3514_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3514_onTap_runningActionsCount = window.obj3514_onTap_runningActionsCount - 1;

if (window.obj3514_onTap_runningActionsCount < 0) {
	window.obj3514_onTap_runningActionsCount = 0;
} else if (window.obj3514_onTap_runningActionsCount == 0) {
	obj3514_onTap_actionGroup2();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3517(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3514_onTap_runningActionsCount = window.obj3514_onTap_runningActionsCount - 1;

if (window.obj3514_onTap_runningActionsCount < 0) {
	window.obj3514_onTap_runningActionsCount = 0;
} else if (window.obj3514_onTap_runningActionsCount == 0) {
	obj3514_onTap_actionGroup2();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3514_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3514_onTap_activeActionGroupIndex = -1;
		$("#obj3514").trigger("obj3514_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3514) {
				console.warn("de-queueing event obj3514." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3514").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3514_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj3693 
hide_3518();
function hide_3518() {
	var selector = "#obj3693";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3514_onTap_runningActionsCount = obj3514_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3514_onTap_runningActionsCount = window.obj3514_onTap_runningActionsCount - 1;

if (window.obj3514_onTap_runningActionsCount < 0) {
	window.obj3514_onTap_runningActionsCount = 0;
} else if (window.obj3514_onTap_runningActionsCount == 0) {
	obj3514_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3518(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3514_onTap_runningActionsCount = window.obj3514_onTap_runningActionsCount - 1;

if (window.obj3514_onTap_runningActionsCount < 0) {
	window.obj3514_onTap_runningActionsCount = 0;
} else if (window.obj3514_onTap_runningActionsCount == 0) {
	obj3514_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}







//	action: stopMovie 
//	target: obj3693 
stopMovie_3519();
function stopMovie_3519() {
	window.obj3514_onTap_runningActionsCount = obj3514_onTap_runningActionsCount + 1;

	var myVideo = $("#obj3693")[0];
	myVideo.pause();
	window.obj3514_onTap_runningActionsCount = window.obj3514_onTap_runningActionsCount - 1;

if (window.obj3514_onTap_runningActionsCount < 0) {
	window.obj3514_onTap_runningActionsCount = 0;
} else if (window.obj3514_onTap_runningActionsCount == 0) {
	obj3514_onTap_actionGroup3();
}
}




































};
obj3514_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3514_onTap_activeActionGroupIndex = -1;
		$("#obj3514").trigger("obj3514_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3514) {
				console.warn("de-queueing event obj3514." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3514").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3514_onTap_activeActionGroupIndex = 3;
	














































};
obj3502_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3502_onTap_activeActionGroupIndex = -1;
		$("#obj3502").trigger("obj3502_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3502) {
				console.warn("de-queueing event obj3502." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3502").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3502_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3502 
hide_3504();
function hide_3504() {
	var selector = "#obj3502";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3502_onTap_runningActionsCount = obj3502_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3502_onTap_runningActionsCount = window.obj3502_onTap_runningActionsCount - 1;

if (window.obj3502_onTap_runningActionsCount < 0) {
	window.obj3502_onTap_runningActionsCount = 0;
} else if (window.obj3502_onTap_runningActionsCount == 0) {
	obj3502_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3504(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3502_onTap_runningActionsCount = window.obj3502_onTap_runningActionsCount - 1;

if (window.obj3502_onTap_runningActionsCount < 0) {
	window.obj3502_onTap_runningActionsCount = 0;
} else if (window.obj3502_onTap_runningActionsCount == 0) {
	obj3502_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: hide
//	selector: obj#obj3668 
hide_3506();
function hide_3506() {
	var selector = "#obj3668";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3502_onTap_runningActionsCount = obj3502_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3502_onTap_runningActionsCount = window.obj3502_onTap_runningActionsCount - 1;

if (window.obj3502_onTap_runningActionsCount < 0) {
	window.obj3502_onTap_runningActionsCount = 0;
} else if (window.obj3502_onTap_runningActionsCount == 0) {
	obj3502_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3506(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3502_onTap_runningActionsCount = window.obj3502_onTap_runningActionsCount - 1;

if (window.obj3502_onTap_runningActionsCount < 0) {
	window.obj3502_onTap_runningActionsCount = 0;
} else if (window.obj3502_onTap_runningActionsCount == 0) {
	obj3502_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: show 
//	selector: #obj3508
(function(){
	window.obj3502_onTap_runningActionsCount = obj3502_onTap_runningActionsCount + 1;


	var selector = "#obj3508";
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
					window.obj3502_onTap_runningActionsCount = window.obj3502_onTap_runningActionsCount - 1;

if (window.obj3502_onTap_runningActionsCount < 0) {
	window.obj3502_onTap_runningActionsCount = 0;
} else if (window.obj3502_onTap_runningActionsCount == 0) {
	obj3502_onTap_actionGroup1();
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
				window.obj3502_onTap_runningActionsCount = window.obj3502_onTap_runningActionsCount - 1;

if (window.obj3502_onTap_runningActionsCount < 0) {
	window.obj3502_onTap_runningActionsCount = 0;
} else if (window.obj3502_onTap_runningActionsCount == 0) {
	obj3502_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3502_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3502_onTap_activeActionGroupIndex = -1;
		$("#obj3502").trigger("obj3502_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3502) {
				console.warn("de-queueing event obj3502." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3502").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3502_onTap_activeActionGroupIndex = 1;
	


//	action: show 
//	selector: #obj2499
(function(){
	window.obj3502_onTap_runningActionsCount = obj3502_onTap_runningActionsCount + 1;


	var selector = "#obj2499";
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
					window.obj3502_onTap_runningActionsCount = window.obj3502_onTap_runningActionsCount - 1;

if (window.obj3502_onTap_runningActionsCount < 0) {
	window.obj3502_onTap_runningActionsCount = 0;
} else if (window.obj3502_onTap_runningActionsCount == 0) {
	obj3502_onTap_actionGroup2();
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
				window.obj3502_onTap_runningActionsCount = window.obj3502_onTap_runningActionsCount - 1;

if (window.obj3502_onTap_runningActionsCount < 0) {
	window.obj3502_onTap_runningActionsCount = 0;
} else if (window.obj3502_onTap_runningActionsCount == 0) {
	obj3502_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3502_onTap_actionGroup2 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3502_onTap_activeActionGroupIndex = -1;
		$("#obj3502").trigger("obj3502_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3502) {
				console.warn("de-queueing event obj3502." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3502").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3502_onTap_activeActionGroupIndex = 2;
	














































};
obj3533_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3533_onTap_activeActionGroupIndex = -1;
		$("#obj3533").trigger("obj3533_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3533) {
				console.warn("de-queueing event obj3533." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3533").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3533_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3535();
function goToPage_3535() {
	window.obj3533_onTap_runningActionsCount = obj3533_onTap_runningActionsCount + 1;

	$("#anchor102")[0].click();
	window.obj3533_onTap_runningActionsCount = window.obj3533_onTap_runningActionsCount - 1;

if (window.obj3533_onTap_runningActionsCount < 0) {
	window.obj3533_onTap_runningActionsCount = 0;
} else if (window.obj3533_onTap_runningActionsCount == 0) {
	obj3533_onTap_actionGroup1();
}
}













































};
obj3533_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3533_onTap_activeActionGroupIndex = -1;
		$("#obj3533").trigger("obj3533_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3533) {
				console.warn("de-queueing event obj3533." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3533").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3533_onTap_activeActionGroupIndex = 1;
	














































};
obj3529_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3529_onTap_activeActionGroupIndex = -1;
		$("#obj3529").trigger("obj3529_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3529) {
				console.warn("de-queueing event obj3529." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3529").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3529_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3532();
function goToPage_3532() {
	window.obj3529_onTap_runningActionsCount = obj3529_onTap_runningActionsCount + 1;

	$("#anchor103")[0].click();
	window.obj3529_onTap_runningActionsCount = window.obj3529_onTap_runningActionsCount - 1;

if (window.obj3529_onTap_runningActionsCount < 0) {
	window.obj3529_onTap_runningActionsCount = 0;
} else if (window.obj3529_onTap_runningActionsCount == 0) {
	obj3529_onTap_actionGroup1();
}
}













































};
obj3529_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3529_onTap_activeActionGroupIndex = -1;
		$("#obj3529").trigger("obj3529_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3529) {
				console.warn("de-queueing event obj3529." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3529").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3529_onTap_activeActionGroupIndex = 1;
	














































};
obj3499_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3499_onTap_activeActionGroupIndex = -1;
		$("#obj3499").trigger("obj3499_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3499) {
				console.warn("de-queueing event obj3499." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3499").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3499_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3501();
function goToPage_3501() {
	window.obj3499_onTap_runningActionsCount = obj3499_onTap_runningActionsCount + 1;

	$("#anchor104")[0].click();
	window.obj3499_onTap_runningActionsCount = window.obj3499_onTap_runningActionsCount - 1;

if (window.obj3499_onTap_runningActionsCount < 0) {
	window.obj3499_onTap_runningActionsCount = 0;
} else if (window.obj3499_onTap_runningActionsCount == 0) {
	obj3499_onTap_actionGroup1();
}
}













































};
obj3499_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3499_onTap_activeActionGroupIndex = -1;
		$("#obj3499").trigger("obj3499_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3499) {
				console.warn("de-queueing event obj3499." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3499").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3499_onTap_activeActionGroupIndex = 1;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		
















































































































































































/*
 *
 *   obj3495: Event Touch Down
 *
 */

$("#obj3495").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3495_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3495_onTap is still running");
	return;
}
var obj3495_onTap_runningActionsCount = 0;
var obj3495_onTap_loopCount = 0;
obj3495_onTap_actionGroup0();
});


















/*
 *
 *   obj3508: Event Touch Down
 *
 */

$("#obj3508").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3508_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3508_onTap is still running");
	return;
}
var obj3508_onTap_runningActionsCount = 0;
var obj3508_onTap_loopCount = 0;
obj3508_onTap_actionGroup0();
});





































/*
 *
 *   obj3520: Event Touch Down
 *
 */

$("#obj3520").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3520_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3520_onTap is still running");
	return;
}
var obj3520_onTap_runningActionsCount = 0;
var obj3520_onTap_loopCount = 0;
obj3520_onTap_actionGroup0();
});


















/*
 *
 *   obj3514: Event Touch Down
 *
 */

$("#obj3514").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3514_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3514_onTap is still running");
	return;
}
var obj3514_onTap_runningActionsCount = 0;
var obj3514_onTap_loopCount = 0;
obj3514_onTap_actionGroup0();
});


















/*
 *
 *   obj3502: Event Touch Down
 *
 */

$("#obj3502").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3502_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3502_onTap is still running");
	return;
}
var obj3502_onTap_runningActionsCount = 0;
var obj3502_onTap_loopCount = 0;
obj3502_onTap_actionGroup0();
});


















/*
 *
 *   obj3533: Event Touch Down
 *
 */

$("#obj3533").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3533_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3533_onTap is still running");
	return;
}
var obj3533_onTap_runningActionsCount = 0;
var obj3533_onTap_loopCount = 0;
obj3533_onTap_actionGroup0();
});


















/*
 *
 *   obj3529: Event Touch Down
 *
 */

$("#obj3529").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3529_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3529_onTap is still running");
	return;
}
var obj3529_onTap_runningActionsCount = 0;
var obj3529_onTap_loopCount = 0;
obj3529_onTap_actionGroup0();
});


















/*
 *
 *   obj3499: Event Touch Down
 *
 */

$("#obj3499").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3499_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3499_onTap is still running");
	return;
}
var obj3499_onTap_runningActionsCount = 0;
var obj3499_onTap_loopCount = 0;
obj3499_onTap_actionGroup0();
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
	
$("#obj3005").trigger('SCEventShow');
$("#obj2442").trigger('SCEventShow');
$("#obj2444").trigger('SCEventShow');
$("#obj2499").trigger('SCEventShow');
$("#obj2446").trigger('SCEventShow');
$("#obj2448").trigger('SCEventShow');
$("#obj3536").trigger('SCEventShow');
$("#obj3495").trigger('SCEventShow');
$("#obj3508").trigger('SCEventShow');
$("#obj3526").trigger('SCEventShow');
$("#obj3520").trigger('SCEventShow');
$("#obj3533").trigger('SCEventShow');
$("#obj3529").trigger('SCEventShow');
$("#obj3499").trigger('SCEventShow');
	

});