pubcoder.projectID = pubcoder.projectID || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.id = pubcoder.project.id || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.title = pubcoder.project.title || "Momo and the Leopards";
pubcoder.page.id = pubcoder.page.id || 2313;
pubcoder.page.title = pubcoder.page.title || "Page 10";
pubcoder.page.number = pubcoder.page.number || 11;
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
var obj3409_onTap_activeActionGroupIndex = -1;
var obj3409_onTap_runningActionsCount = 0;
var obj3409_onTap_loopCount = 0;
var obj3422_onTap_activeActionGroupIndex = -1;
var obj3422_onTap_runningActionsCount = 0;
var obj3422_onTap_loopCount = 0;
var obj3434_onTap_activeActionGroupIndex = -1;
var obj3434_onTap_runningActionsCount = 0;
var obj3434_onTap_loopCount = 0;
var obj3428_onTap_activeActionGroupIndex = -1;
var obj3428_onTap_runningActionsCount = 0;
var obj3428_onTap_loopCount = 0;
var obj3416_onTap_activeActionGroupIndex = -1;
var obj3416_onTap_runningActionsCount = 0;
var obj3416_onTap_loopCount = 0;
var obj3447_onTap_activeActionGroupIndex = -1;
var obj3447_onTap_runningActionsCount = 0;
var obj3447_onTap_loopCount = 0;
var obj3443_onTap_activeActionGroupIndex = -1;
var obj3443_onTap_runningActionsCount = 0;
var obj3443_onTap_loopCount = 0;
var obj3413_onTap_activeActionGroupIndex = -1;
var obj3413_onTap_runningActionsCount = 0;
var obj3413_onTap_loopCount = 0;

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
		
obj3409_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3409_onTap_activeActionGroupIndex = -1;
		$("#obj3409").trigger("obj3409_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3409) {
				console.warn("de-queueing event obj3409." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3409").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3409_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3412();
function goToPage_3412() {
	window.obj3409_onTap_runningActionsCount = obj3409_onTap_runningActionsCount + 1;

	$("#anchor87")[0].click();
	window.obj3409_onTap_runningActionsCount = window.obj3409_onTap_runningActionsCount - 1;

if (window.obj3409_onTap_runningActionsCount < 0) {
	window.obj3409_onTap_runningActionsCount = 0;
} else if (window.obj3409_onTap_runningActionsCount == 0) {
	obj3409_onTap_actionGroup1();
}
}













































};
obj3409_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3409_onTap_activeActionGroupIndex = -1;
		$("#obj3409").trigger("obj3409_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3409) {
				console.warn("de-queueing event obj3409." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3409").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3409_onTap_activeActionGroupIndex = 1;
	














































};
obj3422_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3422_onTap_activeActionGroupIndex = -1;
		$("#obj3422").trigger("obj3422_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3422) {
				console.warn("de-queueing event obj3422." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3422").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3422_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3422 
hide_3424();
function hide_3424() {
	var selector = "#obj3422";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3422_onTap_runningActionsCount = obj3422_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3422_onTap_runningActionsCount = window.obj3422_onTap_runningActionsCount - 1;

if (window.obj3422_onTap_runningActionsCount < 0) {
	window.obj3422_onTap_runningActionsCount = 0;
} else if (window.obj3422_onTap_runningActionsCount == 0) {
	obj3422_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3424(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3422_onTap_runningActionsCount = window.obj3422_onTap_runningActionsCount - 1;

if (window.obj3422_onTap_runningActionsCount < 0) {
	window.obj3422_onTap_runningActionsCount = 0;
} else if (window.obj3422_onTap_runningActionsCount == 0) {
	obj3422_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3422_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3422_onTap_activeActionGroupIndex = -1;
		$("#obj3422").trigger("obj3422_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3422) {
				console.warn("de-queueing event obj3422." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3422").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3422_onTap_activeActionGroupIndex = 1;
	


//	action: show 
//	selector: #obj3416
(function(){
	window.obj3422_onTap_runningActionsCount = obj3422_onTap_runningActionsCount + 1;


	var selector = "#obj3416";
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
					window.obj3422_onTap_runningActionsCount = window.obj3422_onTap_runningActionsCount - 1;

if (window.obj3422_onTap_runningActionsCount < 0) {
	window.obj3422_onTap_runningActionsCount = 0;
} else if (window.obj3422_onTap_runningActionsCount == 0) {
	obj3422_onTap_actionGroup2();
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
				window.obj3422_onTap_runningActionsCount = window.obj3422_onTap_runningActionsCount - 1;

if (window.obj3422_onTap_runningActionsCount < 0) {
	window.obj3422_onTap_runningActionsCount = 0;
} else if (window.obj3422_onTap_runningActionsCount == 0) {
	obj3422_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3422_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3422_onTap_activeActionGroupIndex = -1;
		$("#obj3422").trigger("obj3422_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3422) {
				console.warn("de-queueing event obj3422." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3422").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3422_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj2405 
hide_3426();
function hide_3426() {
	var selector = "#obj2405";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3422_onTap_runningActionsCount = obj3422_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3422_onTap_runningActionsCount = window.obj3422_onTap_runningActionsCount - 1;

if (window.obj3422_onTap_runningActionsCount < 0) {
	window.obj3422_onTap_runningActionsCount = 0;
} else if (window.obj3422_onTap_runningActionsCount == 0) {
	obj3422_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3426(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3422_onTap_runningActionsCount = window.obj3422_onTap_runningActionsCount - 1;

if (window.obj3422_onTap_runningActionsCount < 0) {
	window.obj3422_onTap_runningActionsCount = 0;
} else if (window.obj3422_onTap_runningActionsCount == 0) {
	obj3422_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3422_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3422_onTap_activeActionGroupIndex = -1;
		$("#obj3422").trigger("obj3422_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3422) {
				console.warn("de-queueing event obj3422." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3422").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3422_onTap_activeActionGroupIndex = 3;
	


//	action: show 
//	selector: #obj3662
(function(){
	window.obj3422_onTap_runningActionsCount = obj3422_onTap_runningActionsCount + 1;


	var selector = "#obj3662";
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
					window.obj3422_onTap_runningActionsCount = window.obj3422_onTap_runningActionsCount - 1;

if (window.obj3422_onTap_runningActionsCount < 0) {
	window.obj3422_onTap_runningActionsCount = 0;
} else if (window.obj3422_onTap_runningActionsCount == 0) {
	obj3422_onTap_actionGroup4();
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
				window.obj3422_onTap_runningActionsCount = window.obj3422_onTap_runningActionsCount - 1;

if (window.obj3422_onTap_runningActionsCount < 0) {
	window.obj3422_onTap_runningActionsCount = 0;
} else if (window.obj3422_onTap_runningActionsCount == 0) {
	obj3422_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3422_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3422_onTap_activeActionGroupIndex = -1;
		$("#obj3422").trigger("obj3422_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3422) {
				console.warn("de-queueing event obj3422." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3422").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3422_onTap_activeActionGroupIndex = 4;
	














































};
obj3434_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3434_onTap_activeActionGroupIndex = -1;
		$("#obj3434").trigger("obj3434_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3434) {
				console.warn("de-queueing event obj3434." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3434").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3434_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj3687
(function(){
	window.obj3434_onTap_runningActionsCount = obj3434_onTap_runningActionsCount + 1;


	var selector = "#obj3687";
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
					window.obj3434_onTap_runningActionsCount = window.obj3434_onTap_runningActionsCount - 1;

if (window.obj3434_onTap_runningActionsCount < 0) {
	window.obj3434_onTap_runningActionsCount = 0;
} else if (window.obj3434_onTap_runningActionsCount == 0) {
	obj3434_onTap_actionGroup1();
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
				window.obj3434_onTap_runningActionsCount = window.obj3434_onTap_runningActionsCount - 1;

if (window.obj3434_onTap_runningActionsCount < 0) {
	window.obj3434_onTap_runningActionsCount = 0;
} else if (window.obj3434_onTap_runningActionsCount == 0) {
	obj3434_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3434_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3434_onTap_activeActionGroupIndex = -1;
		$("#obj3434").trigger("obj3434_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3434) {
				console.warn("de-queueing event obj3434." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3434").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3434_onTap_activeActionGroupIndex = 1;
	







//	action: playMovie
//	target: obj3687 
playMovie_3437();
function playMovie_3437() {
	window.obj3434_onTap_runningActionsCount = obj3434_onTap_runningActionsCount + 1;

	var myVideo = $("#obj3687")[0];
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
		    window.obj3434_onTap_runningActionsCount = window.obj3434_onTap_runningActionsCount - 1;

if (window.obj3434_onTap_runningActionsCount < 0) {
	window.obj3434_onTap_runningActionsCount = 0;
} else if (window.obj3434_onTap_runningActionsCount == 0) {
	obj3434_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj3434_onTap_runningActionsCount = window.obj3434_onTap_runningActionsCount - 1;

if (window.obj3434_onTap_runningActionsCount < 0) {
	window.obj3434_onTap_runningActionsCount = 0;
} else if (window.obj3434_onTap_runningActionsCount == 0) {
	obj3434_onTap_actionGroup2();
}
	}
}






































};
obj3434_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3434_onTap_activeActionGroupIndex = -1;
		$("#obj3434").trigger("obj3434_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3434) {
				console.warn("de-queueing event obj3434." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3434").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3434_onTap_activeActionGroupIndex = 2;
	


//	action: show 
//	selector: #obj3428
(function(){
	window.obj3434_onTap_runningActionsCount = obj3434_onTap_runningActionsCount + 1;


	var selector = "#obj3428";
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
					window.obj3434_onTap_runningActionsCount = window.obj3434_onTap_runningActionsCount - 1;

if (window.obj3434_onTap_runningActionsCount < 0) {
	window.obj3434_onTap_runningActionsCount = 0;
} else if (window.obj3434_onTap_runningActionsCount == 0) {
	obj3434_onTap_actionGroup3();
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
				window.obj3434_onTap_runningActionsCount = window.obj3434_onTap_runningActionsCount - 1;

if (window.obj3434_onTap_runningActionsCount < 0) {
	window.obj3434_onTap_runningActionsCount = 0;
} else if (window.obj3434_onTap_runningActionsCount == 0) {
	obj3434_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3434_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3434_onTap_activeActionGroupIndex = -1;
		$("#obj3434").trigger("obj3434_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3434) {
				console.warn("de-queueing event obj3434." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3434").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3434_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj3434 
hide_3439();
function hide_3439() {
	var selector = "#obj3434";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3434_onTap_runningActionsCount = obj3434_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3434_onTap_runningActionsCount = window.obj3434_onTap_runningActionsCount - 1;

if (window.obj3434_onTap_runningActionsCount < 0) {
	window.obj3434_onTap_runningActionsCount = 0;
} else if (window.obj3434_onTap_runningActionsCount == 0) {
	obj3434_onTap_actionGroup4();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3439(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3434_onTap_runningActionsCount = window.obj3434_onTap_runningActionsCount - 1;

if (window.obj3434_onTap_runningActionsCount < 0) {
	window.obj3434_onTap_runningActionsCount = 0;
} else if (window.obj3434_onTap_runningActionsCount == 0) {
	obj3434_onTap_actionGroup4();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3434_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3434_onTap_activeActionGroupIndex = -1;
		$("#obj3434").trigger("obj3434_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3434) {
				console.warn("de-queueing event obj3434." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3434").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3434_onTap_activeActionGroupIndex = 4;
	














































};
obj3428_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3428_onTap_activeActionGroupIndex = -1;
		$("#obj3428").trigger("obj3428_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3428) {
				console.warn("de-queueing event obj3428." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3428").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3428_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj3434
(function(){
	window.obj3428_onTap_runningActionsCount = obj3428_onTap_runningActionsCount + 1;


	var selector = "#obj3434";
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
					window.obj3428_onTap_runningActionsCount = window.obj3428_onTap_runningActionsCount - 1;

if (window.obj3428_onTap_runningActionsCount < 0) {
	window.obj3428_onTap_runningActionsCount = 0;
} else if (window.obj3428_onTap_runningActionsCount == 0) {
	obj3428_onTap_actionGroup1();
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
				window.obj3428_onTap_runningActionsCount = window.obj3428_onTap_runningActionsCount - 1;

if (window.obj3428_onTap_runningActionsCount < 0) {
	window.obj3428_onTap_runningActionsCount = 0;
} else if (window.obj3428_onTap_runningActionsCount == 0) {
	obj3428_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3428_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3428_onTap_activeActionGroupIndex = -1;
		$("#obj3428").trigger("obj3428_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3428) {
				console.warn("de-queueing event obj3428." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3428").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3428_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj3428 
hide_3431();
function hide_3431() {
	var selector = "#obj3428";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3428_onTap_runningActionsCount = obj3428_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3428_onTap_runningActionsCount = window.obj3428_onTap_runningActionsCount - 1;

if (window.obj3428_onTap_runningActionsCount < 0) {
	window.obj3428_onTap_runningActionsCount = 0;
} else if (window.obj3428_onTap_runningActionsCount == 0) {
	obj3428_onTap_actionGroup2();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3431(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3428_onTap_runningActionsCount = window.obj3428_onTap_runningActionsCount - 1;

if (window.obj3428_onTap_runningActionsCount < 0) {
	window.obj3428_onTap_runningActionsCount = 0;
} else if (window.obj3428_onTap_runningActionsCount == 0) {
	obj3428_onTap_actionGroup2();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3428_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3428_onTap_activeActionGroupIndex = -1;
		$("#obj3428").trigger("obj3428_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3428) {
				console.warn("de-queueing event obj3428." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3428").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3428_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj3687 
hide_3432();
function hide_3432() {
	var selector = "#obj3687";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3428_onTap_runningActionsCount = obj3428_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3428_onTap_runningActionsCount = window.obj3428_onTap_runningActionsCount - 1;

if (window.obj3428_onTap_runningActionsCount < 0) {
	window.obj3428_onTap_runningActionsCount = 0;
} else if (window.obj3428_onTap_runningActionsCount == 0) {
	obj3428_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3432(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3428_onTap_runningActionsCount = window.obj3428_onTap_runningActionsCount - 1;

if (window.obj3428_onTap_runningActionsCount < 0) {
	window.obj3428_onTap_runningActionsCount = 0;
} else if (window.obj3428_onTap_runningActionsCount == 0) {
	obj3428_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}







//	action: stopMovie 
//	target: obj3687 
stopMovie_3433();
function stopMovie_3433() {
	window.obj3428_onTap_runningActionsCount = obj3428_onTap_runningActionsCount + 1;

	var myVideo = $("#obj3687")[0];
	myVideo.pause();
	window.obj3428_onTap_runningActionsCount = window.obj3428_onTap_runningActionsCount - 1;

if (window.obj3428_onTap_runningActionsCount < 0) {
	window.obj3428_onTap_runningActionsCount = 0;
} else if (window.obj3428_onTap_runningActionsCount == 0) {
	obj3428_onTap_actionGroup3();
}
}




































};
obj3428_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3428_onTap_activeActionGroupIndex = -1;
		$("#obj3428").trigger("obj3428_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3428) {
				console.warn("de-queueing event obj3428." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3428").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3428_onTap_activeActionGroupIndex = 3;
	














































};
obj3416_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3416_onTap_activeActionGroupIndex = -1;
		$("#obj3416").trigger("obj3416_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3416) {
				console.warn("de-queueing event obj3416." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3416").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3416_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3416 
hide_3418();
function hide_3418() {
	var selector = "#obj3416";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3416_onTap_runningActionsCount = obj3416_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3416_onTap_runningActionsCount = window.obj3416_onTap_runningActionsCount - 1;

if (window.obj3416_onTap_runningActionsCount < 0) {
	window.obj3416_onTap_runningActionsCount = 0;
} else if (window.obj3416_onTap_runningActionsCount == 0) {
	obj3416_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3418(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3416_onTap_runningActionsCount = window.obj3416_onTap_runningActionsCount - 1;

if (window.obj3416_onTap_runningActionsCount < 0) {
	window.obj3416_onTap_runningActionsCount = 0;
} else if (window.obj3416_onTap_runningActionsCount == 0) {
	obj3416_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: hide
//	selector: obj#obj3662 
hide_3420();
function hide_3420() {
	var selector = "#obj3662";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3416_onTap_runningActionsCount = obj3416_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3416_onTap_runningActionsCount = window.obj3416_onTap_runningActionsCount - 1;

if (window.obj3416_onTap_runningActionsCount < 0) {
	window.obj3416_onTap_runningActionsCount = 0;
} else if (window.obj3416_onTap_runningActionsCount == 0) {
	obj3416_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3420(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3416_onTap_runningActionsCount = window.obj3416_onTap_runningActionsCount - 1;

if (window.obj3416_onTap_runningActionsCount < 0) {
	window.obj3416_onTap_runningActionsCount = 0;
} else if (window.obj3416_onTap_runningActionsCount == 0) {
	obj3416_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: show 
//	selector: #obj3422
(function(){
	window.obj3416_onTap_runningActionsCount = obj3416_onTap_runningActionsCount + 1;


	var selector = "#obj3422";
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
					window.obj3416_onTap_runningActionsCount = window.obj3416_onTap_runningActionsCount - 1;

if (window.obj3416_onTap_runningActionsCount < 0) {
	window.obj3416_onTap_runningActionsCount = 0;
} else if (window.obj3416_onTap_runningActionsCount == 0) {
	obj3416_onTap_actionGroup1();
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
				window.obj3416_onTap_runningActionsCount = window.obj3416_onTap_runningActionsCount - 1;

if (window.obj3416_onTap_runningActionsCount < 0) {
	window.obj3416_onTap_runningActionsCount = 0;
} else if (window.obj3416_onTap_runningActionsCount == 0) {
	obj3416_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3416_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3416_onTap_activeActionGroupIndex = -1;
		$("#obj3416").trigger("obj3416_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3416) {
				console.warn("de-queueing event obj3416." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3416").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3416_onTap_activeActionGroupIndex = 1;
	


//	action: show 
//	selector: #obj2405
(function(){
	window.obj3416_onTap_runningActionsCount = obj3416_onTap_runningActionsCount + 1;


	var selector = "#obj2405";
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
					window.obj3416_onTap_runningActionsCount = window.obj3416_onTap_runningActionsCount - 1;

if (window.obj3416_onTap_runningActionsCount < 0) {
	window.obj3416_onTap_runningActionsCount = 0;
} else if (window.obj3416_onTap_runningActionsCount == 0) {
	obj3416_onTap_actionGroup2();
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
				window.obj3416_onTap_runningActionsCount = window.obj3416_onTap_runningActionsCount - 1;

if (window.obj3416_onTap_runningActionsCount < 0) {
	window.obj3416_onTap_runningActionsCount = 0;
} else if (window.obj3416_onTap_runningActionsCount == 0) {
	obj3416_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3416_onTap_actionGroup2 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3416_onTap_activeActionGroupIndex = -1;
		$("#obj3416").trigger("obj3416_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3416) {
				console.warn("de-queueing event obj3416." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3416").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3416_onTap_activeActionGroupIndex = 2;
	














































};
obj3447_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3447_onTap_activeActionGroupIndex = -1;
		$("#obj3447").trigger("obj3447_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3447) {
				console.warn("de-queueing event obj3447." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3447").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3447_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3449();
function goToPage_3449() {
	window.obj3447_onTap_runningActionsCount = obj3447_onTap_runningActionsCount + 1;

	$("#anchor88")[0].click();
	window.obj3447_onTap_runningActionsCount = window.obj3447_onTap_runningActionsCount - 1;

if (window.obj3447_onTap_runningActionsCount < 0) {
	window.obj3447_onTap_runningActionsCount = 0;
} else if (window.obj3447_onTap_runningActionsCount == 0) {
	obj3447_onTap_actionGroup1();
}
}













































};
obj3447_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3447_onTap_activeActionGroupIndex = -1;
		$("#obj3447").trigger("obj3447_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3447) {
				console.warn("de-queueing event obj3447." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3447").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3447_onTap_activeActionGroupIndex = 1;
	














































};
obj3443_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3443_onTap_activeActionGroupIndex = -1;
		$("#obj3443").trigger("obj3443_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3443) {
				console.warn("de-queueing event obj3443." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3443").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3443_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3446();
function goToPage_3446() {
	window.obj3443_onTap_runningActionsCount = obj3443_onTap_runningActionsCount + 1;

	$("#anchor89")[0].click();
	window.obj3443_onTap_runningActionsCount = window.obj3443_onTap_runningActionsCount - 1;

if (window.obj3443_onTap_runningActionsCount < 0) {
	window.obj3443_onTap_runningActionsCount = 0;
} else if (window.obj3443_onTap_runningActionsCount == 0) {
	obj3443_onTap_actionGroup1();
}
}













































};
obj3443_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3443_onTap_activeActionGroupIndex = -1;
		$("#obj3443").trigger("obj3443_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3443) {
				console.warn("de-queueing event obj3443." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3443").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3443_onTap_activeActionGroupIndex = 1;
	














































};
obj3413_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3413_onTap_activeActionGroupIndex = -1;
		$("#obj3413").trigger("obj3413_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3413) {
				console.warn("de-queueing event obj3413." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3413").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3413_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3415();
function goToPage_3415() {
	window.obj3413_onTap_runningActionsCount = obj3413_onTap_runningActionsCount + 1;

	$("#anchor90")[0].click();
	window.obj3413_onTap_runningActionsCount = window.obj3413_onTap_runningActionsCount - 1;

if (window.obj3413_onTap_runningActionsCount < 0) {
	window.obj3413_onTap_runningActionsCount = 0;
} else if (window.obj3413_onTap_runningActionsCount == 0) {
	obj3413_onTap_actionGroup1();
}
}













































};
obj3413_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3413_onTap_activeActionGroupIndex = -1;
		$("#obj3413").trigger("obj3413_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3413) {
				console.warn("de-queueing event obj3413." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3413").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3413_onTap_activeActionGroupIndex = 1;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		
















































































































































































/*
 *
 *   obj3409: Event Touch Down
 *
 */

$("#obj3409").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3409_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3409_onTap is still running");
	return;
}
var obj3409_onTap_runningActionsCount = 0;
var obj3409_onTap_loopCount = 0;
obj3409_onTap_actionGroup0();
});


















/*
 *
 *   obj3422: Event Touch Down
 *
 */

$("#obj3422").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3422_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3422_onTap is still running");
	return;
}
var obj3422_onTap_runningActionsCount = 0;
var obj3422_onTap_loopCount = 0;
obj3422_onTap_actionGroup0();
});





































/*
 *
 *   obj3434: Event Touch Down
 *
 */

$("#obj3434").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3434_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3434_onTap is still running");
	return;
}
var obj3434_onTap_runningActionsCount = 0;
var obj3434_onTap_loopCount = 0;
obj3434_onTap_actionGroup0();
});


















/*
 *
 *   obj3428: Event Touch Down
 *
 */

$("#obj3428").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3428_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3428_onTap is still running");
	return;
}
var obj3428_onTap_runningActionsCount = 0;
var obj3428_onTap_loopCount = 0;
obj3428_onTap_actionGroup0();
});


















/*
 *
 *   obj3416: Event Touch Down
 *
 */

$("#obj3416").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3416_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3416_onTap is still running");
	return;
}
var obj3416_onTap_runningActionsCount = 0;
var obj3416_onTap_loopCount = 0;
obj3416_onTap_actionGroup0();
});


















/*
 *
 *   obj3447: Event Touch Down
 *
 */

$("#obj3447").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3447_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3447_onTap is still running");
	return;
}
var obj3447_onTap_runningActionsCount = 0;
var obj3447_onTap_loopCount = 0;
obj3447_onTap_actionGroup0();
});


















/*
 *
 *   obj3443: Event Touch Down
 *
 */

$("#obj3443").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3443_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3443_onTap is still running");
	return;
}
var obj3443_onTap_runningActionsCount = 0;
var obj3443_onTap_loopCount = 0;
obj3443_onTap_actionGroup0();
});


















/*
 *
 *   obj3413: Event Touch Down
 *
 */

$("#obj3413").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3413_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3413_onTap is still running");
	return;
}
var obj3413_onTap_runningActionsCount = 0;
var obj3413_onTap_loopCount = 0;
obj3413_onTap_actionGroup0();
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
	
$("#obj2999").trigger('SCEventShow');
$("#obj2348").trigger('SCEventShow');
$("#obj2350").trigger('SCEventShow');
$("#obj2405").trigger('SCEventShow');
$("#obj2352").trigger('SCEventShow');
$("#obj2354").trigger('SCEventShow');
$("#obj3450").trigger('SCEventShow');
$("#obj3409").trigger('SCEventShow');
$("#obj3422").trigger('SCEventShow');
$("#obj3440").trigger('SCEventShow');
$("#obj3434").trigger('SCEventShow');
$("#obj3447").trigger('SCEventShow');
$("#obj3443").trigger('SCEventShow');
$("#obj3413").trigger('SCEventShow');
	

});