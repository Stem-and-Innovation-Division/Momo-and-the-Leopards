pubcoder.projectID = pubcoder.projectID || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.id = pubcoder.project.id || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.title = pubcoder.project.title || "Momo and the Leopards";
pubcoder.page.id = pubcoder.page.id || 2211;
pubcoder.page.title = pubcoder.page.title || "Page 8";
pubcoder.page.number = pubcoder.page.number || 9;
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
var obj3323_onTap_activeActionGroupIndex = -1;
var obj3323_onTap_runningActionsCount = 0;
var obj3323_onTap_loopCount = 0;
var obj3336_onTap_activeActionGroupIndex = -1;
var obj3336_onTap_runningActionsCount = 0;
var obj3336_onTap_loopCount = 0;
var obj3348_onTap_activeActionGroupIndex = -1;
var obj3348_onTap_runningActionsCount = 0;
var obj3348_onTap_loopCount = 0;
var obj3342_onTap_activeActionGroupIndex = -1;
var obj3342_onTap_runningActionsCount = 0;
var obj3342_onTap_loopCount = 0;
var obj3330_onTap_activeActionGroupIndex = -1;
var obj3330_onTap_runningActionsCount = 0;
var obj3330_onTap_loopCount = 0;
var obj3361_onTap_activeActionGroupIndex = -1;
var obj3361_onTap_runningActionsCount = 0;
var obj3361_onTap_loopCount = 0;
var obj3357_onTap_activeActionGroupIndex = -1;
var obj3357_onTap_runningActionsCount = 0;
var obj3357_onTap_loopCount = 0;
var obj3327_onTap_activeActionGroupIndex = -1;
var obj3327_onTap_runningActionsCount = 0;
var obj3327_onTap_loopCount = 0;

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
		
obj3323_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3323_onTap_activeActionGroupIndex = -1;
		$("#obj3323").trigger("obj3323_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3323) {
				console.warn("de-queueing event obj3323." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3323").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3323_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3326();
function goToPage_3326() {
	window.obj3323_onTap_runningActionsCount = obj3323_onTap_runningActionsCount + 1;

	$("#anchor73")[0].click();
	window.obj3323_onTap_runningActionsCount = window.obj3323_onTap_runningActionsCount - 1;

if (window.obj3323_onTap_runningActionsCount < 0) {
	window.obj3323_onTap_runningActionsCount = 0;
} else if (window.obj3323_onTap_runningActionsCount == 0) {
	obj3323_onTap_actionGroup1();
}
}













































};
obj3323_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3323_onTap_activeActionGroupIndex = -1;
		$("#obj3323").trigger("obj3323_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3323) {
				console.warn("de-queueing event obj3323." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3323").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3323_onTap_activeActionGroupIndex = 1;
	














































};
obj3336_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3336_onTap_activeActionGroupIndex = -1;
		$("#obj3336").trigger("obj3336_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3336) {
				console.warn("de-queueing event obj3336." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3336").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3336_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3336 
hide_3338();
function hide_3338() {
	var selector = "#obj3336";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3336_onTap_runningActionsCount = obj3336_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3336_onTap_runningActionsCount = window.obj3336_onTap_runningActionsCount - 1;

if (window.obj3336_onTap_runningActionsCount < 0) {
	window.obj3336_onTap_runningActionsCount = 0;
} else if (window.obj3336_onTap_runningActionsCount == 0) {
	obj3336_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3338(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3336_onTap_runningActionsCount = window.obj3336_onTap_runningActionsCount - 1;

if (window.obj3336_onTap_runningActionsCount < 0) {
	window.obj3336_onTap_runningActionsCount = 0;
} else if (window.obj3336_onTap_runningActionsCount == 0) {
	obj3336_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3336_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3336_onTap_activeActionGroupIndex = -1;
		$("#obj3336").trigger("obj3336_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3336) {
				console.warn("de-queueing event obj3336." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3336").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3336_onTap_activeActionGroupIndex = 1;
	


//	action: show 
//	selector: #obj3330
(function(){
	window.obj3336_onTap_runningActionsCount = obj3336_onTap_runningActionsCount + 1;


	var selector = "#obj3330";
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
					window.obj3336_onTap_runningActionsCount = window.obj3336_onTap_runningActionsCount - 1;

if (window.obj3336_onTap_runningActionsCount < 0) {
	window.obj3336_onTap_runningActionsCount = 0;
} else if (window.obj3336_onTap_runningActionsCount == 0) {
	obj3336_onTap_actionGroup2();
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
				window.obj3336_onTap_runningActionsCount = window.obj3336_onTap_runningActionsCount - 1;

if (window.obj3336_onTap_runningActionsCount < 0) {
	window.obj3336_onTap_runningActionsCount = 0;
} else if (window.obj3336_onTap_runningActionsCount == 0) {
	obj3336_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3336_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3336_onTap_activeActionGroupIndex = -1;
		$("#obj3336").trigger("obj3336_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3336) {
				console.warn("de-queueing event obj3336." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3336").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3336_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj2311 
hide_3340();
function hide_3340() {
	var selector = "#obj2311";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3336_onTap_runningActionsCount = obj3336_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3336_onTap_runningActionsCount = window.obj3336_onTap_runningActionsCount - 1;

if (window.obj3336_onTap_runningActionsCount < 0) {
	window.obj3336_onTap_runningActionsCount = 0;
} else if (window.obj3336_onTap_runningActionsCount == 0) {
	obj3336_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3340(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3336_onTap_runningActionsCount = window.obj3336_onTap_runningActionsCount - 1;

if (window.obj3336_onTap_runningActionsCount < 0) {
	window.obj3336_onTap_runningActionsCount = 0;
} else if (window.obj3336_onTap_runningActionsCount == 0) {
	obj3336_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3336_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3336_onTap_activeActionGroupIndex = -1;
		$("#obj3336").trigger("obj3336_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3336) {
				console.warn("de-queueing event obj3336." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3336").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3336_onTap_activeActionGroupIndex = 3;
	


//	action: show 
//	selector: #obj3658
(function(){
	window.obj3336_onTap_runningActionsCount = obj3336_onTap_runningActionsCount + 1;


	var selector = "#obj3658";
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
					window.obj3336_onTap_runningActionsCount = window.obj3336_onTap_runningActionsCount - 1;

if (window.obj3336_onTap_runningActionsCount < 0) {
	window.obj3336_onTap_runningActionsCount = 0;
} else if (window.obj3336_onTap_runningActionsCount == 0) {
	obj3336_onTap_actionGroup4();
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
				window.obj3336_onTap_runningActionsCount = window.obj3336_onTap_runningActionsCount - 1;

if (window.obj3336_onTap_runningActionsCount < 0) {
	window.obj3336_onTap_runningActionsCount = 0;
} else if (window.obj3336_onTap_runningActionsCount == 0) {
	obj3336_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3336_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3336_onTap_activeActionGroupIndex = -1;
		$("#obj3336").trigger("obj3336_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3336) {
				console.warn("de-queueing event obj3336." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3336").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3336_onTap_activeActionGroupIndex = 4;
	














































};
obj3348_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3348_onTap_activeActionGroupIndex = -1;
		$("#obj3348").trigger("obj3348_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3348) {
				console.warn("de-queueing event obj3348." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3348").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3348_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj3681
(function(){
	window.obj3348_onTap_runningActionsCount = obj3348_onTap_runningActionsCount + 1;


	var selector = "#obj3681";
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
					window.obj3348_onTap_runningActionsCount = window.obj3348_onTap_runningActionsCount - 1;

if (window.obj3348_onTap_runningActionsCount < 0) {
	window.obj3348_onTap_runningActionsCount = 0;
} else if (window.obj3348_onTap_runningActionsCount == 0) {
	obj3348_onTap_actionGroup1();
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
				window.obj3348_onTap_runningActionsCount = window.obj3348_onTap_runningActionsCount - 1;

if (window.obj3348_onTap_runningActionsCount < 0) {
	window.obj3348_onTap_runningActionsCount = 0;
} else if (window.obj3348_onTap_runningActionsCount == 0) {
	obj3348_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3348_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3348_onTap_activeActionGroupIndex = -1;
		$("#obj3348").trigger("obj3348_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3348) {
				console.warn("de-queueing event obj3348." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3348").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3348_onTap_activeActionGroupIndex = 1;
	







//	action: playMovie
//	target: obj3681 
playMovie_3351();
function playMovie_3351() {
	window.obj3348_onTap_runningActionsCount = obj3348_onTap_runningActionsCount + 1;

	var myVideo = $("#obj3681")[0];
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
		    window.obj3348_onTap_runningActionsCount = window.obj3348_onTap_runningActionsCount - 1;

if (window.obj3348_onTap_runningActionsCount < 0) {
	window.obj3348_onTap_runningActionsCount = 0;
} else if (window.obj3348_onTap_runningActionsCount == 0) {
	obj3348_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj3348_onTap_runningActionsCount = window.obj3348_onTap_runningActionsCount - 1;

if (window.obj3348_onTap_runningActionsCount < 0) {
	window.obj3348_onTap_runningActionsCount = 0;
} else if (window.obj3348_onTap_runningActionsCount == 0) {
	obj3348_onTap_actionGroup2();
}
	}
}






































};
obj3348_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3348_onTap_activeActionGroupIndex = -1;
		$("#obj3348").trigger("obj3348_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3348) {
				console.warn("de-queueing event obj3348." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3348").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3348_onTap_activeActionGroupIndex = 2;
	


//	action: show 
//	selector: #obj3342
(function(){
	window.obj3348_onTap_runningActionsCount = obj3348_onTap_runningActionsCount + 1;


	var selector = "#obj3342";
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
					window.obj3348_onTap_runningActionsCount = window.obj3348_onTap_runningActionsCount - 1;

if (window.obj3348_onTap_runningActionsCount < 0) {
	window.obj3348_onTap_runningActionsCount = 0;
} else if (window.obj3348_onTap_runningActionsCount == 0) {
	obj3348_onTap_actionGroup3();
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
				window.obj3348_onTap_runningActionsCount = window.obj3348_onTap_runningActionsCount - 1;

if (window.obj3348_onTap_runningActionsCount < 0) {
	window.obj3348_onTap_runningActionsCount = 0;
} else if (window.obj3348_onTap_runningActionsCount == 0) {
	obj3348_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3348_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3348_onTap_activeActionGroupIndex = -1;
		$("#obj3348").trigger("obj3348_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3348) {
				console.warn("de-queueing event obj3348." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3348").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3348_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj3348 
hide_3353();
function hide_3353() {
	var selector = "#obj3348";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3348_onTap_runningActionsCount = obj3348_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3348_onTap_runningActionsCount = window.obj3348_onTap_runningActionsCount - 1;

if (window.obj3348_onTap_runningActionsCount < 0) {
	window.obj3348_onTap_runningActionsCount = 0;
} else if (window.obj3348_onTap_runningActionsCount == 0) {
	obj3348_onTap_actionGroup4();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3353(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3348_onTap_runningActionsCount = window.obj3348_onTap_runningActionsCount - 1;

if (window.obj3348_onTap_runningActionsCount < 0) {
	window.obj3348_onTap_runningActionsCount = 0;
} else if (window.obj3348_onTap_runningActionsCount == 0) {
	obj3348_onTap_actionGroup4();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3348_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3348_onTap_activeActionGroupIndex = -1;
		$("#obj3348").trigger("obj3348_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3348) {
				console.warn("de-queueing event obj3348." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3348").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3348_onTap_activeActionGroupIndex = 4;
	














































};
obj3342_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3342_onTap_activeActionGroupIndex = -1;
		$("#obj3342").trigger("obj3342_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3342) {
				console.warn("de-queueing event obj3342." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3342").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3342_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj3348
(function(){
	window.obj3342_onTap_runningActionsCount = obj3342_onTap_runningActionsCount + 1;


	var selector = "#obj3348";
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
					window.obj3342_onTap_runningActionsCount = window.obj3342_onTap_runningActionsCount - 1;

if (window.obj3342_onTap_runningActionsCount < 0) {
	window.obj3342_onTap_runningActionsCount = 0;
} else if (window.obj3342_onTap_runningActionsCount == 0) {
	obj3342_onTap_actionGroup1();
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
				window.obj3342_onTap_runningActionsCount = window.obj3342_onTap_runningActionsCount - 1;

if (window.obj3342_onTap_runningActionsCount < 0) {
	window.obj3342_onTap_runningActionsCount = 0;
} else if (window.obj3342_onTap_runningActionsCount == 0) {
	obj3342_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3342_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3342_onTap_activeActionGroupIndex = -1;
		$("#obj3342").trigger("obj3342_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3342) {
				console.warn("de-queueing event obj3342." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3342").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3342_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj3342 
hide_3345();
function hide_3345() {
	var selector = "#obj3342";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3342_onTap_runningActionsCount = obj3342_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3342_onTap_runningActionsCount = window.obj3342_onTap_runningActionsCount - 1;

if (window.obj3342_onTap_runningActionsCount < 0) {
	window.obj3342_onTap_runningActionsCount = 0;
} else if (window.obj3342_onTap_runningActionsCount == 0) {
	obj3342_onTap_actionGroup2();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3345(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3342_onTap_runningActionsCount = window.obj3342_onTap_runningActionsCount - 1;

if (window.obj3342_onTap_runningActionsCount < 0) {
	window.obj3342_onTap_runningActionsCount = 0;
} else if (window.obj3342_onTap_runningActionsCount == 0) {
	obj3342_onTap_actionGroup2();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3342_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3342_onTap_activeActionGroupIndex = -1;
		$("#obj3342").trigger("obj3342_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3342) {
				console.warn("de-queueing event obj3342." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3342").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3342_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj3681 
hide_3346();
function hide_3346() {
	var selector = "#obj3681";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3342_onTap_runningActionsCount = obj3342_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3342_onTap_runningActionsCount = window.obj3342_onTap_runningActionsCount - 1;

if (window.obj3342_onTap_runningActionsCount < 0) {
	window.obj3342_onTap_runningActionsCount = 0;
} else if (window.obj3342_onTap_runningActionsCount == 0) {
	obj3342_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3346(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3342_onTap_runningActionsCount = window.obj3342_onTap_runningActionsCount - 1;

if (window.obj3342_onTap_runningActionsCount < 0) {
	window.obj3342_onTap_runningActionsCount = 0;
} else if (window.obj3342_onTap_runningActionsCount == 0) {
	obj3342_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}







//	action: stopMovie 
//	target: obj3681 
stopMovie_3347();
function stopMovie_3347() {
	window.obj3342_onTap_runningActionsCount = obj3342_onTap_runningActionsCount + 1;

	var myVideo = $("#obj3681")[0];
	myVideo.pause();
	window.obj3342_onTap_runningActionsCount = window.obj3342_onTap_runningActionsCount - 1;

if (window.obj3342_onTap_runningActionsCount < 0) {
	window.obj3342_onTap_runningActionsCount = 0;
} else if (window.obj3342_onTap_runningActionsCount == 0) {
	obj3342_onTap_actionGroup3();
}
}




































};
obj3342_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3342_onTap_activeActionGroupIndex = -1;
		$("#obj3342").trigger("obj3342_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3342) {
				console.warn("de-queueing event obj3342." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3342").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3342_onTap_activeActionGroupIndex = 3;
	














































};
obj3330_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3330_onTap_activeActionGroupIndex = -1;
		$("#obj3330").trigger("obj3330_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3330) {
				console.warn("de-queueing event obj3330." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3330").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3330_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3330 
hide_3332();
function hide_3332() {
	var selector = "#obj3330";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3330_onTap_runningActionsCount = obj3330_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3330_onTap_runningActionsCount = window.obj3330_onTap_runningActionsCount - 1;

if (window.obj3330_onTap_runningActionsCount < 0) {
	window.obj3330_onTap_runningActionsCount = 0;
} else if (window.obj3330_onTap_runningActionsCount == 0) {
	obj3330_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3332(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3330_onTap_runningActionsCount = window.obj3330_onTap_runningActionsCount - 1;

if (window.obj3330_onTap_runningActionsCount < 0) {
	window.obj3330_onTap_runningActionsCount = 0;
} else if (window.obj3330_onTap_runningActionsCount == 0) {
	obj3330_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: hide
//	selector: obj#obj3658 
hide_3334();
function hide_3334() {
	var selector = "#obj3658";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3330_onTap_runningActionsCount = obj3330_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3330_onTap_runningActionsCount = window.obj3330_onTap_runningActionsCount - 1;

if (window.obj3330_onTap_runningActionsCount < 0) {
	window.obj3330_onTap_runningActionsCount = 0;
} else if (window.obj3330_onTap_runningActionsCount == 0) {
	obj3330_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3334(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3330_onTap_runningActionsCount = window.obj3330_onTap_runningActionsCount - 1;

if (window.obj3330_onTap_runningActionsCount < 0) {
	window.obj3330_onTap_runningActionsCount = 0;
} else if (window.obj3330_onTap_runningActionsCount == 0) {
	obj3330_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: show 
//	selector: #obj3336
(function(){
	window.obj3330_onTap_runningActionsCount = obj3330_onTap_runningActionsCount + 1;


	var selector = "#obj3336";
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
					window.obj3330_onTap_runningActionsCount = window.obj3330_onTap_runningActionsCount - 1;

if (window.obj3330_onTap_runningActionsCount < 0) {
	window.obj3330_onTap_runningActionsCount = 0;
} else if (window.obj3330_onTap_runningActionsCount == 0) {
	obj3330_onTap_actionGroup1();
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
				window.obj3330_onTap_runningActionsCount = window.obj3330_onTap_runningActionsCount - 1;

if (window.obj3330_onTap_runningActionsCount < 0) {
	window.obj3330_onTap_runningActionsCount = 0;
} else if (window.obj3330_onTap_runningActionsCount == 0) {
	obj3330_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3330_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3330_onTap_activeActionGroupIndex = -1;
		$("#obj3330").trigger("obj3330_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3330) {
				console.warn("de-queueing event obj3330." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3330").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3330_onTap_activeActionGroupIndex = 1;
	


//	action: show 
//	selector: #obj2311
(function(){
	window.obj3330_onTap_runningActionsCount = obj3330_onTap_runningActionsCount + 1;


	var selector = "#obj2311";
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
					window.obj3330_onTap_runningActionsCount = window.obj3330_onTap_runningActionsCount - 1;

if (window.obj3330_onTap_runningActionsCount < 0) {
	window.obj3330_onTap_runningActionsCount = 0;
} else if (window.obj3330_onTap_runningActionsCount == 0) {
	obj3330_onTap_actionGroup2();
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
				window.obj3330_onTap_runningActionsCount = window.obj3330_onTap_runningActionsCount - 1;

if (window.obj3330_onTap_runningActionsCount < 0) {
	window.obj3330_onTap_runningActionsCount = 0;
} else if (window.obj3330_onTap_runningActionsCount == 0) {
	obj3330_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3330_onTap_actionGroup2 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3330_onTap_activeActionGroupIndex = -1;
		$("#obj3330").trigger("obj3330_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3330) {
				console.warn("de-queueing event obj3330." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3330").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3330_onTap_activeActionGroupIndex = 2;
	














































};
obj3361_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3361_onTap_activeActionGroupIndex = -1;
		$("#obj3361").trigger("obj3361_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3361) {
				console.warn("de-queueing event obj3361." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3361").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3361_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3363();
function goToPage_3363() {
	window.obj3361_onTap_runningActionsCount = obj3361_onTap_runningActionsCount + 1;

	$("#anchor74")[0].click();
	window.obj3361_onTap_runningActionsCount = window.obj3361_onTap_runningActionsCount - 1;

if (window.obj3361_onTap_runningActionsCount < 0) {
	window.obj3361_onTap_runningActionsCount = 0;
} else if (window.obj3361_onTap_runningActionsCount == 0) {
	obj3361_onTap_actionGroup1();
}
}













































};
obj3361_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3361_onTap_activeActionGroupIndex = -1;
		$("#obj3361").trigger("obj3361_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3361) {
				console.warn("de-queueing event obj3361." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3361").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3361_onTap_activeActionGroupIndex = 1;
	














































};
obj3357_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3357_onTap_activeActionGroupIndex = -1;
		$("#obj3357").trigger("obj3357_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3357) {
				console.warn("de-queueing event obj3357." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3357").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3357_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3360();
function goToPage_3360() {
	window.obj3357_onTap_runningActionsCount = obj3357_onTap_runningActionsCount + 1;

	$("#anchor75")[0].click();
	window.obj3357_onTap_runningActionsCount = window.obj3357_onTap_runningActionsCount - 1;

if (window.obj3357_onTap_runningActionsCount < 0) {
	window.obj3357_onTap_runningActionsCount = 0;
} else if (window.obj3357_onTap_runningActionsCount == 0) {
	obj3357_onTap_actionGroup1();
}
}













































};
obj3357_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3357_onTap_activeActionGroupIndex = -1;
		$("#obj3357").trigger("obj3357_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3357) {
				console.warn("de-queueing event obj3357." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3357").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3357_onTap_activeActionGroupIndex = 1;
	














































};
obj3327_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3327_onTap_activeActionGroupIndex = -1;
		$("#obj3327").trigger("obj3327_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3327) {
				console.warn("de-queueing event obj3327." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3327").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3327_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3329();
function goToPage_3329() {
	window.obj3327_onTap_runningActionsCount = obj3327_onTap_runningActionsCount + 1;

	$("#anchor76")[0].click();
	window.obj3327_onTap_runningActionsCount = window.obj3327_onTap_runningActionsCount - 1;

if (window.obj3327_onTap_runningActionsCount < 0) {
	window.obj3327_onTap_runningActionsCount = 0;
} else if (window.obj3327_onTap_runningActionsCount == 0) {
	obj3327_onTap_actionGroup1();
}
}













































};
obj3327_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3327_onTap_activeActionGroupIndex = -1;
		$("#obj3327").trigger("obj3327_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3327) {
				console.warn("de-queueing event obj3327." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3327").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3327_onTap_activeActionGroupIndex = 1;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		
















































































































































































/*
 *
 *   obj3323: Event Touch Down
 *
 */

$("#obj3323").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3323_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3323_onTap is still running");
	return;
}
var obj3323_onTap_runningActionsCount = 0;
var obj3323_onTap_loopCount = 0;
obj3323_onTap_actionGroup0();
});


















/*
 *
 *   obj3336: Event Touch Down
 *
 */

$("#obj3336").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3336_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3336_onTap is still running");
	return;
}
var obj3336_onTap_runningActionsCount = 0;
var obj3336_onTap_loopCount = 0;
obj3336_onTap_actionGroup0();
});





































/*
 *
 *   obj3348: Event Touch Down
 *
 */

$("#obj3348").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3348_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3348_onTap is still running");
	return;
}
var obj3348_onTap_runningActionsCount = 0;
var obj3348_onTap_loopCount = 0;
obj3348_onTap_actionGroup0();
});


















/*
 *
 *   obj3342: Event Touch Down
 *
 */

$("#obj3342").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3342_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3342_onTap is still running");
	return;
}
var obj3342_onTap_runningActionsCount = 0;
var obj3342_onTap_loopCount = 0;
obj3342_onTap_actionGroup0();
});


















/*
 *
 *   obj3330: Event Touch Down
 *
 */

$("#obj3330").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3330_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3330_onTap is still running");
	return;
}
var obj3330_onTap_runningActionsCount = 0;
var obj3330_onTap_loopCount = 0;
obj3330_onTap_actionGroup0();
});


















/*
 *
 *   obj3361: Event Touch Down
 *
 */

$("#obj3361").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3361_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3361_onTap is still running");
	return;
}
var obj3361_onTap_runningActionsCount = 0;
var obj3361_onTap_loopCount = 0;
obj3361_onTap_actionGroup0();
});


















/*
 *
 *   obj3357: Event Touch Down
 *
 */

$("#obj3357").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3357_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3357_onTap is still running");
	return;
}
var obj3357_onTap_runningActionsCount = 0;
var obj3357_onTap_loopCount = 0;
obj3357_onTap_actionGroup0();
});


















/*
 *
 *   obj3327: Event Touch Down
 *
 */

$("#obj3327").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3327_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3327_onTap is still running");
	return;
}
var obj3327_onTap_runningActionsCount = 0;
var obj3327_onTap_loopCount = 0;
obj3327_onTap_actionGroup0();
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
	
$("#obj2993").trigger('SCEventShow');
$("#obj2246").trigger('SCEventShow');
$("#obj2248").trigger('SCEventShow');
$("#obj2311").trigger('SCEventShow');
$("#obj2250").trigger('SCEventShow');
$("#obj2252").trigger('SCEventShow');
$("#obj3364").trigger('SCEventShow');
$("#obj3323").trigger('SCEventShow');
$("#obj3336").trigger('SCEventShow');
$("#obj3354").trigger('SCEventShow');
$("#obj3348").trigger('SCEventShow');
$("#obj3361").trigger('SCEventShow');
$("#obj3357").trigger('SCEventShow');
$("#obj3327").trigger('SCEventShow');
	

});