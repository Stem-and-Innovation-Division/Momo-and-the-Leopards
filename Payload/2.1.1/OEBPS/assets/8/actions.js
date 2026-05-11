pubcoder.projectID = pubcoder.projectID || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.id = pubcoder.project.id || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.title = pubcoder.project.title || "Momo and the Leopards";
pubcoder.page.id = pubcoder.page.id || 2164;
pubcoder.page.title = pubcoder.page.title || "Page 7";
pubcoder.page.number = pubcoder.page.number || 8;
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
var obj3280_onTap_activeActionGroupIndex = -1;
var obj3280_onTap_runningActionsCount = 0;
var obj3280_onTap_loopCount = 0;
var obj3293_onTap_activeActionGroupIndex = -1;
var obj3293_onTap_runningActionsCount = 0;
var obj3293_onTap_loopCount = 0;
var obj3305_onTap_activeActionGroupIndex = -1;
var obj3305_onTap_runningActionsCount = 0;
var obj3305_onTap_loopCount = 0;
var obj3299_onTap_activeActionGroupIndex = -1;
var obj3299_onTap_runningActionsCount = 0;
var obj3299_onTap_loopCount = 0;
var obj3287_onTap_activeActionGroupIndex = -1;
var obj3287_onTap_runningActionsCount = 0;
var obj3287_onTap_loopCount = 0;
var obj3318_onTap_activeActionGroupIndex = -1;
var obj3318_onTap_runningActionsCount = 0;
var obj3318_onTap_loopCount = 0;
var obj3314_onTap_activeActionGroupIndex = -1;
var obj3314_onTap_runningActionsCount = 0;
var obj3314_onTap_loopCount = 0;
var obj3284_onTap_activeActionGroupIndex = -1;
var obj3284_onTap_runningActionsCount = 0;
var obj3284_onTap_loopCount = 0;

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
		
obj3280_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3280_onTap_activeActionGroupIndex = -1;
		$("#obj3280").trigger("obj3280_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3280) {
				console.warn("de-queueing event obj3280." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3280").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3280_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3283();
function goToPage_3283() {
	window.obj3280_onTap_runningActionsCount = obj3280_onTap_runningActionsCount + 1;

	$("#anchor66")[0].click();
	window.obj3280_onTap_runningActionsCount = window.obj3280_onTap_runningActionsCount - 1;

if (window.obj3280_onTap_runningActionsCount < 0) {
	window.obj3280_onTap_runningActionsCount = 0;
} else if (window.obj3280_onTap_runningActionsCount == 0) {
	obj3280_onTap_actionGroup1();
}
}













































};
obj3280_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3280_onTap_activeActionGroupIndex = -1;
		$("#obj3280").trigger("obj3280_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3280) {
				console.warn("de-queueing event obj3280." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3280").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3280_onTap_activeActionGroupIndex = 1;
	














































};
obj3293_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3293_onTap_activeActionGroupIndex = -1;
		$("#obj3293").trigger("obj3293_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3293) {
				console.warn("de-queueing event obj3293." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3293").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3293_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3293 
hide_3295();
function hide_3295() {
	var selector = "#obj3293";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3293_onTap_runningActionsCount = obj3293_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3293_onTap_runningActionsCount = window.obj3293_onTap_runningActionsCount - 1;

if (window.obj3293_onTap_runningActionsCount < 0) {
	window.obj3293_onTap_runningActionsCount = 0;
} else if (window.obj3293_onTap_runningActionsCount == 0) {
	obj3293_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3295(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3293_onTap_runningActionsCount = window.obj3293_onTap_runningActionsCount - 1;

if (window.obj3293_onTap_runningActionsCount < 0) {
	window.obj3293_onTap_runningActionsCount = 0;
} else if (window.obj3293_onTap_runningActionsCount == 0) {
	obj3293_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3293_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3293_onTap_activeActionGroupIndex = -1;
		$("#obj3293").trigger("obj3293_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3293) {
				console.warn("de-queueing event obj3293." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3293").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3293_onTap_activeActionGroupIndex = 1;
	


//	action: show 
//	selector: #obj3287
(function(){
	window.obj3293_onTap_runningActionsCount = obj3293_onTap_runningActionsCount + 1;


	var selector = "#obj3287";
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
					window.obj3293_onTap_runningActionsCount = window.obj3293_onTap_runningActionsCount - 1;

if (window.obj3293_onTap_runningActionsCount < 0) {
	window.obj3293_onTap_runningActionsCount = 0;
} else if (window.obj3293_onTap_runningActionsCount == 0) {
	obj3293_onTap_actionGroup2();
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
				window.obj3293_onTap_runningActionsCount = window.obj3293_onTap_runningActionsCount - 1;

if (window.obj3293_onTap_runningActionsCount < 0) {
	window.obj3293_onTap_runningActionsCount = 0;
} else if (window.obj3293_onTap_runningActionsCount == 0) {
	obj3293_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3293_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3293_onTap_activeActionGroupIndex = -1;
		$("#obj3293").trigger("obj3293_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3293) {
				console.warn("de-queueing event obj3293." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3293").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3293_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj2264 
hide_3297();
function hide_3297() {
	var selector = "#obj2264";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3293_onTap_runningActionsCount = obj3293_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3293_onTap_runningActionsCount = window.obj3293_onTap_runningActionsCount - 1;

if (window.obj3293_onTap_runningActionsCount < 0) {
	window.obj3293_onTap_runningActionsCount = 0;
} else if (window.obj3293_onTap_runningActionsCount == 0) {
	obj3293_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3297(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3293_onTap_runningActionsCount = window.obj3293_onTap_runningActionsCount - 1;

if (window.obj3293_onTap_runningActionsCount < 0) {
	window.obj3293_onTap_runningActionsCount = 0;
} else if (window.obj3293_onTap_runningActionsCount == 0) {
	obj3293_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3293_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3293_onTap_activeActionGroupIndex = -1;
		$("#obj3293").trigger("obj3293_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3293) {
				console.warn("de-queueing event obj3293." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3293").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3293_onTap_activeActionGroupIndex = 3;
	


//	action: show 
//	selector: #obj3656
(function(){
	window.obj3293_onTap_runningActionsCount = obj3293_onTap_runningActionsCount + 1;


	var selector = "#obj3656";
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
					window.obj3293_onTap_runningActionsCount = window.obj3293_onTap_runningActionsCount - 1;

if (window.obj3293_onTap_runningActionsCount < 0) {
	window.obj3293_onTap_runningActionsCount = 0;
} else if (window.obj3293_onTap_runningActionsCount == 0) {
	obj3293_onTap_actionGroup4();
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
				window.obj3293_onTap_runningActionsCount = window.obj3293_onTap_runningActionsCount - 1;

if (window.obj3293_onTap_runningActionsCount < 0) {
	window.obj3293_onTap_runningActionsCount = 0;
} else if (window.obj3293_onTap_runningActionsCount == 0) {
	obj3293_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3293_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3293_onTap_activeActionGroupIndex = -1;
		$("#obj3293").trigger("obj3293_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3293) {
				console.warn("de-queueing event obj3293." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3293").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3293_onTap_activeActionGroupIndex = 4;
	














































};
obj3305_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3305_onTap_activeActionGroupIndex = -1;
		$("#obj3305").trigger("obj3305_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3305) {
				console.warn("de-queueing event obj3305." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3305").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3305_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj3678
(function(){
	window.obj3305_onTap_runningActionsCount = obj3305_onTap_runningActionsCount + 1;


	var selector = "#obj3678";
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
					window.obj3305_onTap_runningActionsCount = window.obj3305_onTap_runningActionsCount - 1;

if (window.obj3305_onTap_runningActionsCount < 0) {
	window.obj3305_onTap_runningActionsCount = 0;
} else if (window.obj3305_onTap_runningActionsCount == 0) {
	obj3305_onTap_actionGroup1();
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
				window.obj3305_onTap_runningActionsCount = window.obj3305_onTap_runningActionsCount - 1;

if (window.obj3305_onTap_runningActionsCount < 0) {
	window.obj3305_onTap_runningActionsCount = 0;
} else if (window.obj3305_onTap_runningActionsCount == 0) {
	obj3305_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3305_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3305_onTap_activeActionGroupIndex = -1;
		$("#obj3305").trigger("obj3305_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3305) {
				console.warn("de-queueing event obj3305." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3305").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3305_onTap_activeActionGroupIndex = 1;
	







//	action: playMovie
//	target: obj3678 
playMovie_3308();
function playMovie_3308() {
	window.obj3305_onTap_runningActionsCount = obj3305_onTap_runningActionsCount + 1;

	var myVideo = $("#obj3678")[0];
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
		    window.obj3305_onTap_runningActionsCount = window.obj3305_onTap_runningActionsCount - 1;

if (window.obj3305_onTap_runningActionsCount < 0) {
	window.obj3305_onTap_runningActionsCount = 0;
} else if (window.obj3305_onTap_runningActionsCount == 0) {
	obj3305_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj3305_onTap_runningActionsCount = window.obj3305_onTap_runningActionsCount - 1;

if (window.obj3305_onTap_runningActionsCount < 0) {
	window.obj3305_onTap_runningActionsCount = 0;
} else if (window.obj3305_onTap_runningActionsCount == 0) {
	obj3305_onTap_actionGroup2();
}
	}
}






































};
obj3305_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3305_onTap_activeActionGroupIndex = -1;
		$("#obj3305").trigger("obj3305_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3305) {
				console.warn("de-queueing event obj3305." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3305").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3305_onTap_activeActionGroupIndex = 2;
	


//	action: show 
//	selector: #obj3299
(function(){
	window.obj3305_onTap_runningActionsCount = obj3305_onTap_runningActionsCount + 1;


	var selector = "#obj3299";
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
					window.obj3305_onTap_runningActionsCount = window.obj3305_onTap_runningActionsCount - 1;

if (window.obj3305_onTap_runningActionsCount < 0) {
	window.obj3305_onTap_runningActionsCount = 0;
} else if (window.obj3305_onTap_runningActionsCount == 0) {
	obj3305_onTap_actionGroup3();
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
				window.obj3305_onTap_runningActionsCount = window.obj3305_onTap_runningActionsCount - 1;

if (window.obj3305_onTap_runningActionsCount < 0) {
	window.obj3305_onTap_runningActionsCount = 0;
} else if (window.obj3305_onTap_runningActionsCount == 0) {
	obj3305_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3305_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3305_onTap_activeActionGroupIndex = -1;
		$("#obj3305").trigger("obj3305_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3305) {
				console.warn("de-queueing event obj3305." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3305").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3305_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj3305 
hide_3310();
function hide_3310() {
	var selector = "#obj3305";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3305_onTap_runningActionsCount = obj3305_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3305_onTap_runningActionsCount = window.obj3305_onTap_runningActionsCount - 1;

if (window.obj3305_onTap_runningActionsCount < 0) {
	window.obj3305_onTap_runningActionsCount = 0;
} else if (window.obj3305_onTap_runningActionsCount == 0) {
	obj3305_onTap_actionGroup4();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3310(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3305_onTap_runningActionsCount = window.obj3305_onTap_runningActionsCount - 1;

if (window.obj3305_onTap_runningActionsCount < 0) {
	window.obj3305_onTap_runningActionsCount = 0;
} else if (window.obj3305_onTap_runningActionsCount == 0) {
	obj3305_onTap_actionGroup4();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3305_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3305_onTap_activeActionGroupIndex = -1;
		$("#obj3305").trigger("obj3305_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3305) {
				console.warn("de-queueing event obj3305." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3305").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3305_onTap_activeActionGroupIndex = 4;
	














































};
obj3299_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3299_onTap_activeActionGroupIndex = -1;
		$("#obj3299").trigger("obj3299_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3299) {
				console.warn("de-queueing event obj3299." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3299").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3299_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj3305
(function(){
	window.obj3299_onTap_runningActionsCount = obj3299_onTap_runningActionsCount + 1;


	var selector = "#obj3305";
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
					window.obj3299_onTap_runningActionsCount = window.obj3299_onTap_runningActionsCount - 1;

if (window.obj3299_onTap_runningActionsCount < 0) {
	window.obj3299_onTap_runningActionsCount = 0;
} else if (window.obj3299_onTap_runningActionsCount == 0) {
	obj3299_onTap_actionGroup1();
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
				window.obj3299_onTap_runningActionsCount = window.obj3299_onTap_runningActionsCount - 1;

if (window.obj3299_onTap_runningActionsCount < 0) {
	window.obj3299_onTap_runningActionsCount = 0;
} else if (window.obj3299_onTap_runningActionsCount == 0) {
	obj3299_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3299_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3299_onTap_activeActionGroupIndex = -1;
		$("#obj3299").trigger("obj3299_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3299) {
				console.warn("de-queueing event obj3299." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3299").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3299_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj3299 
hide_3302();
function hide_3302() {
	var selector = "#obj3299";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3299_onTap_runningActionsCount = obj3299_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3299_onTap_runningActionsCount = window.obj3299_onTap_runningActionsCount - 1;

if (window.obj3299_onTap_runningActionsCount < 0) {
	window.obj3299_onTap_runningActionsCount = 0;
} else if (window.obj3299_onTap_runningActionsCount == 0) {
	obj3299_onTap_actionGroup2();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3302(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3299_onTap_runningActionsCount = window.obj3299_onTap_runningActionsCount - 1;

if (window.obj3299_onTap_runningActionsCount < 0) {
	window.obj3299_onTap_runningActionsCount = 0;
} else if (window.obj3299_onTap_runningActionsCount == 0) {
	obj3299_onTap_actionGroup2();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3299_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3299_onTap_activeActionGroupIndex = -1;
		$("#obj3299").trigger("obj3299_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3299) {
				console.warn("de-queueing event obj3299." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3299").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3299_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj3678 
hide_3303();
function hide_3303() {
	var selector = "#obj3678";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3299_onTap_runningActionsCount = obj3299_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3299_onTap_runningActionsCount = window.obj3299_onTap_runningActionsCount - 1;

if (window.obj3299_onTap_runningActionsCount < 0) {
	window.obj3299_onTap_runningActionsCount = 0;
} else if (window.obj3299_onTap_runningActionsCount == 0) {
	obj3299_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3303(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3299_onTap_runningActionsCount = window.obj3299_onTap_runningActionsCount - 1;

if (window.obj3299_onTap_runningActionsCount < 0) {
	window.obj3299_onTap_runningActionsCount = 0;
} else if (window.obj3299_onTap_runningActionsCount == 0) {
	obj3299_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}







//	action: stopMovie 
//	target: obj3678 
stopMovie_3304();
function stopMovie_3304() {
	window.obj3299_onTap_runningActionsCount = obj3299_onTap_runningActionsCount + 1;

	var myVideo = $("#obj3678")[0];
	myVideo.pause();
	window.obj3299_onTap_runningActionsCount = window.obj3299_onTap_runningActionsCount - 1;

if (window.obj3299_onTap_runningActionsCount < 0) {
	window.obj3299_onTap_runningActionsCount = 0;
} else if (window.obj3299_onTap_runningActionsCount == 0) {
	obj3299_onTap_actionGroup3();
}
}




































};
obj3299_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3299_onTap_activeActionGroupIndex = -1;
		$("#obj3299").trigger("obj3299_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3299) {
				console.warn("de-queueing event obj3299." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3299").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3299_onTap_activeActionGroupIndex = 3;
	














































};
obj3287_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3287_onTap_activeActionGroupIndex = -1;
		$("#obj3287").trigger("obj3287_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3287) {
				console.warn("de-queueing event obj3287." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3287").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3287_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3287 
hide_3289();
function hide_3289() {
	var selector = "#obj3287";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3287_onTap_runningActionsCount = obj3287_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3287_onTap_runningActionsCount = window.obj3287_onTap_runningActionsCount - 1;

if (window.obj3287_onTap_runningActionsCount < 0) {
	window.obj3287_onTap_runningActionsCount = 0;
} else if (window.obj3287_onTap_runningActionsCount == 0) {
	obj3287_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3289(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3287_onTap_runningActionsCount = window.obj3287_onTap_runningActionsCount - 1;

if (window.obj3287_onTap_runningActionsCount < 0) {
	window.obj3287_onTap_runningActionsCount = 0;
} else if (window.obj3287_onTap_runningActionsCount == 0) {
	obj3287_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: hide
//	selector: obj#obj3656 
hide_3291();
function hide_3291() {
	var selector = "#obj3656";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3287_onTap_runningActionsCount = obj3287_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3287_onTap_runningActionsCount = window.obj3287_onTap_runningActionsCount - 1;

if (window.obj3287_onTap_runningActionsCount < 0) {
	window.obj3287_onTap_runningActionsCount = 0;
} else if (window.obj3287_onTap_runningActionsCount == 0) {
	obj3287_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3291(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3287_onTap_runningActionsCount = window.obj3287_onTap_runningActionsCount - 1;

if (window.obj3287_onTap_runningActionsCount < 0) {
	window.obj3287_onTap_runningActionsCount = 0;
} else if (window.obj3287_onTap_runningActionsCount == 0) {
	obj3287_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: show 
//	selector: #obj3293
(function(){
	window.obj3287_onTap_runningActionsCount = obj3287_onTap_runningActionsCount + 1;


	var selector = "#obj3293";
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
					window.obj3287_onTap_runningActionsCount = window.obj3287_onTap_runningActionsCount - 1;

if (window.obj3287_onTap_runningActionsCount < 0) {
	window.obj3287_onTap_runningActionsCount = 0;
} else if (window.obj3287_onTap_runningActionsCount == 0) {
	obj3287_onTap_actionGroup1();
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
				window.obj3287_onTap_runningActionsCount = window.obj3287_onTap_runningActionsCount - 1;

if (window.obj3287_onTap_runningActionsCount < 0) {
	window.obj3287_onTap_runningActionsCount = 0;
} else if (window.obj3287_onTap_runningActionsCount == 0) {
	obj3287_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3287_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3287_onTap_activeActionGroupIndex = -1;
		$("#obj3287").trigger("obj3287_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3287) {
				console.warn("de-queueing event obj3287." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3287").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3287_onTap_activeActionGroupIndex = 1;
	


//	action: show 
//	selector: #obj2264
(function(){
	window.obj3287_onTap_runningActionsCount = obj3287_onTap_runningActionsCount + 1;


	var selector = "#obj2264";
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
					window.obj3287_onTap_runningActionsCount = window.obj3287_onTap_runningActionsCount - 1;

if (window.obj3287_onTap_runningActionsCount < 0) {
	window.obj3287_onTap_runningActionsCount = 0;
} else if (window.obj3287_onTap_runningActionsCount == 0) {
	obj3287_onTap_actionGroup2();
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
				window.obj3287_onTap_runningActionsCount = window.obj3287_onTap_runningActionsCount - 1;

if (window.obj3287_onTap_runningActionsCount < 0) {
	window.obj3287_onTap_runningActionsCount = 0;
} else if (window.obj3287_onTap_runningActionsCount == 0) {
	obj3287_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3287_onTap_actionGroup2 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3287_onTap_activeActionGroupIndex = -1;
		$("#obj3287").trigger("obj3287_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3287) {
				console.warn("de-queueing event obj3287." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3287").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3287_onTap_activeActionGroupIndex = 2;
	














































};
obj3318_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3318_onTap_activeActionGroupIndex = -1;
		$("#obj3318").trigger("obj3318_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3318) {
				console.warn("de-queueing event obj3318." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3318").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3318_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3320();
function goToPage_3320() {
	window.obj3318_onTap_runningActionsCount = obj3318_onTap_runningActionsCount + 1;

	$("#anchor67")[0].click();
	window.obj3318_onTap_runningActionsCount = window.obj3318_onTap_runningActionsCount - 1;

if (window.obj3318_onTap_runningActionsCount < 0) {
	window.obj3318_onTap_runningActionsCount = 0;
} else if (window.obj3318_onTap_runningActionsCount == 0) {
	obj3318_onTap_actionGroup1();
}
}













































};
obj3318_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3318_onTap_activeActionGroupIndex = -1;
		$("#obj3318").trigger("obj3318_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3318) {
				console.warn("de-queueing event obj3318." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3318").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3318_onTap_activeActionGroupIndex = 1;
	














































};
obj3314_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3314_onTap_activeActionGroupIndex = -1;
		$("#obj3314").trigger("obj3314_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3314) {
				console.warn("de-queueing event obj3314." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3314").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3314_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3317();
function goToPage_3317() {
	window.obj3314_onTap_runningActionsCount = obj3314_onTap_runningActionsCount + 1;

	$("#anchor68")[0].click();
	window.obj3314_onTap_runningActionsCount = window.obj3314_onTap_runningActionsCount - 1;

if (window.obj3314_onTap_runningActionsCount < 0) {
	window.obj3314_onTap_runningActionsCount = 0;
} else if (window.obj3314_onTap_runningActionsCount == 0) {
	obj3314_onTap_actionGroup1();
}
}













































};
obj3314_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3314_onTap_activeActionGroupIndex = -1;
		$("#obj3314").trigger("obj3314_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3314) {
				console.warn("de-queueing event obj3314." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3314").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3314_onTap_activeActionGroupIndex = 1;
	














































};
obj3284_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3284_onTap_activeActionGroupIndex = -1;
		$("#obj3284").trigger("obj3284_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3284) {
				console.warn("de-queueing event obj3284." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3284").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3284_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3286();
function goToPage_3286() {
	window.obj3284_onTap_runningActionsCount = obj3284_onTap_runningActionsCount + 1;

	$("#anchor69")[0].click();
	window.obj3284_onTap_runningActionsCount = window.obj3284_onTap_runningActionsCount - 1;

if (window.obj3284_onTap_runningActionsCount < 0) {
	window.obj3284_onTap_runningActionsCount = 0;
} else if (window.obj3284_onTap_runningActionsCount == 0) {
	obj3284_onTap_actionGroup1();
}
}













































};
obj3284_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3284_onTap_activeActionGroupIndex = -1;
		$("#obj3284").trigger("obj3284_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3284) {
				console.warn("de-queueing event obj3284." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3284").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3284_onTap_activeActionGroupIndex = 1;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		
















































































































































































/*
 *
 *   obj3280: Event Touch Down
 *
 */

$("#obj3280").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3280_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3280_onTap is still running");
	return;
}
var obj3280_onTap_runningActionsCount = 0;
var obj3280_onTap_loopCount = 0;
obj3280_onTap_actionGroup0();
});


















/*
 *
 *   obj3293: Event Touch Down
 *
 */

$("#obj3293").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3293_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3293_onTap is still running");
	return;
}
var obj3293_onTap_runningActionsCount = 0;
var obj3293_onTap_loopCount = 0;
obj3293_onTap_actionGroup0();
});





































/*
 *
 *   obj3305: Event Touch Down
 *
 */

$("#obj3305").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3305_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3305_onTap is still running");
	return;
}
var obj3305_onTap_runningActionsCount = 0;
var obj3305_onTap_loopCount = 0;
obj3305_onTap_actionGroup0();
});


















/*
 *
 *   obj3299: Event Touch Down
 *
 */

$("#obj3299").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3299_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3299_onTap is still running");
	return;
}
var obj3299_onTap_runningActionsCount = 0;
var obj3299_onTap_loopCount = 0;
obj3299_onTap_actionGroup0();
});


















/*
 *
 *   obj3287: Event Touch Down
 *
 */

$("#obj3287").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3287_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3287_onTap is still running");
	return;
}
var obj3287_onTap_runningActionsCount = 0;
var obj3287_onTap_loopCount = 0;
obj3287_onTap_actionGroup0();
});


















/*
 *
 *   obj3318: Event Touch Down
 *
 */

$("#obj3318").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3318_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3318_onTap is still running");
	return;
}
var obj3318_onTap_runningActionsCount = 0;
var obj3318_onTap_loopCount = 0;
obj3318_onTap_actionGroup0();
});


















/*
 *
 *   obj3314: Event Touch Down
 *
 */

$("#obj3314").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3314_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3314_onTap is still running");
	return;
}
var obj3314_onTap_runningActionsCount = 0;
var obj3314_onTap_loopCount = 0;
obj3314_onTap_actionGroup0();
});


















/*
 *
 *   obj3284: Event Touch Down
 *
 */

$("#obj3284").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3284_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3284_onTap is still running");
	return;
}
var obj3284_onTap_runningActionsCount = 0;
var obj3284_onTap_loopCount = 0;
obj3284_onTap_actionGroup0();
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
	
$("#obj2989").trigger('SCEventShow');
$("#obj2199").trigger('SCEventShow');
$("#obj2201").trigger('SCEventShow');
$("#obj2264").trigger('SCEventShow');
$("#obj2203").trigger('SCEventShow');
$("#obj2205").trigger('SCEventShow');
$("#obj3321").trigger('SCEventShow');
$("#obj3280").trigger('SCEventShow');
$("#obj3293").trigger('SCEventShow');
$("#obj3311").trigger('SCEventShow');
$("#obj3305").trigger('SCEventShow');
$("#obj3318").trigger('SCEventShow');
$("#obj3314").trigger('SCEventShow');
$("#obj3284").trigger('SCEventShow');
	

});