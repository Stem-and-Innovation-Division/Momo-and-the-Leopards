pubcoder.projectID = pubcoder.projectID || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.id = pubcoder.project.id || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.title = pubcoder.project.title || "Momo and the Leopards";
pubcoder.page.id = pubcoder.page.id || 2266;
pubcoder.page.title = pubcoder.page.title || "Page 9";
pubcoder.page.number = pubcoder.page.number || 10;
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
var obj3366_onTap_activeActionGroupIndex = -1;
var obj3366_onTap_runningActionsCount = 0;
var obj3366_onTap_loopCount = 0;
var obj3379_onTap_activeActionGroupIndex = -1;
var obj3379_onTap_runningActionsCount = 0;
var obj3379_onTap_loopCount = 0;
var obj3391_onTap_activeActionGroupIndex = -1;
var obj3391_onTap_runningActionsCount = 0;
var obj3391_onTap_loopCount = 0;
var obj3385_onTap_activeActionGroupIndex = -1;
var obj3385_onTap_runningActionsCount = 0;
var obj3385_onTap_loopCount = 0;
var obj3373_onTap_activeActionGroupIndex = -1;
var obj3373_onTap_runningActionsCount = 0;
var obj3373_onTap_loopCount = 0;
var obj3404_onTap_activeActionGroupIndex = -1;
var obj3404_onTap_runningActionsCount = 0;
var obj3404_onTap_loopCount = 0;
var obj3400_onTap_activeActionGroupIndex = -1;
var obj3400_onTap_runningActionsCount = 0;
var obj3400_onTap_loopCount = 0;
var obj3370_onTap_activeActionGroupIndex = -1;
var obj3370_onTap_runningActionsCount = 0;
var obj3370_onTap_loopCount = 0;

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
		
obj3366_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3366_onTap_activeActionGroupIndex = -1;
		$("#obj3366").trigger("obj3366_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3366) {
				console.warn("de-queueing event obj3366." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3366").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3366_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3369();
function goToPage_3369() {
	window.obj3366_onTap_runningActionsCount = obj3366_onTap_runningActionsCount + 1;

	$("#anchor80")[0].click();
	window.obj3366_onTap_runningActionsCount = window.obj3366_onTap_runningActionsCount - 1;

if (window.obj3366_onTap_runningActionsCount < 0) {
	window.obj3366_onTap_runningActionsCount = 0;
} else if (window.obj3366_onTap_runningActionsCount == 0) {
	obj3366_onTap_actionGroup1();
}
}













































};
obj3366_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3366_onTap_activeActionGroupIndex = -1;
		$("#obj3366").trigger("obj3366_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3366) {
				console.warn("de-queueing event obj3366." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3366").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3366_onTap_activeActionGroupIndex = 1;
	














































};
obj3379_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3379_onTap_activeActionGroupIndex = -1;
		$("#obj3379").trigger("obj3379_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3379) {
				console.warn("de-queueing event obj3379." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3379").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3379_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3379 
hide_3381();
function hide_3381() {
	var selector = "#obj3379";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3379_onTap_runningActionsCount = obj3379_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3379_onTap_runningActionsCount = window.obj3379_onTap_runningActionsCount - 1;

if (window.obj3379_onTap_runningActionsCount < 0) {
	window.obj3379_onTap_runningActionsCount = 0;
} else if (window.obj3379_onTap_runningActionsCount == 0) {
	obj3379_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3381(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3379_onTap_runningActionsCount = window.obj3379_onTap_runningActionsCount - 1;

if (window.obj3379_onTap_runningActionsCount < 0) {
	window.obj3379_onTap_runningActionsCount = 0;
} else if (window.obj3379_onTap_runningActionsCount == 0) {
	obj3379_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3379_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3379_onTap_activeActionGroupIndex = -1;
		$("#obj3379").trigger("obj3379_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3379) {
				console.warn("de-queueing event obj3379." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3379").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3379_onTap_activeActionGroupIndex = 1;
	


//	action: show 
//	selector: #obj3373
(function(){
	window.obj3379_onTap_runningActionsCount = obj3379_onTap_runningActionsCount + 1;


	var selector = "#obj3373";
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
					window.obj3379_onTap_runningActionsCount = window.obj3379_onTap_runningActionsCount - 1;

if (window.obj3379_onTap_runningActionsCount < 0) {
	window.obj3379_onTap_runningActionsCount = 0;
} else if (window.obj3379_onTap_runningActionsCount == 0) {
	obj3379_onTap_actionGroup2();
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
				window.obj3379_onTap_runningActionsCount = window.obj3379_onTap_runningActionsCount - 1;

if (window.obj3379_onTap_runningActionsCount < 0) {
	window.obj3379_onTap_runningActionsCount = 0;
} else if (window.obj3379_onTap_runningActionsCount == 0) {
	obj3379_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3379_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3379_onTap_activeActionGroupIndex = -1;
		$("#obj3379").trigger("obj3379_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3379) {
				console.warn("de-queueing event obj3379." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3379").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3379_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj2358 
hide_3383();
function hide_3383() {
	var selector = "#obj2358";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3379_onTap_runningActionsCount = obj3379_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3379_onTap_runningActionsCount = window.obj3379_onTap_runningActionsCount - 1;

if (window.obj3379_onTap_runningActionsCount < 0) {
	window.obj3379_onTap_runningActionsCount = 0;
} else if (window.obj3379_onTap_runningActionsCount == 0) {
	obj3379_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3383(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3379_onTap_runningActionsCount = window.obj3379_onTap_runningActionsCount - 1;

if (window.obj3379_onTap_runningActionsCount < 0) {
	window.obj3379_onTap_runningActionsCount = 0;
} else if (window.obj3379_onTap_runningActionsCount == 0) {
	obj3379_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3379_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3379_onTap_activeActionGroupIndex = -1;
		$("#obj3379").trigger("obj3379_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3379) {
				console.warn("de-queueing event obj3379." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3379").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3379_onTap_activeActionGroupIndex = 3;
	


//	action: show 
//	selector: #obj3660
(function(){
	window.obj3379_onTap_runningActionsCount = obj3379_onTap_runningActionsCount + 1;


	var selector = "#obj3660";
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
					window.obj3379_onTap_runningActionsCount = window.obj3379_onTap_runningActionsCount - 1;

if (window.obj3379_onTap_runningActionsCount < 0) {
	window.obj3379_onTap_runningActionsCount = 0;
} else if (window.obj3379_onTap_runningActionsCount == 0) {
	obj3379_onTap_actionGroup4();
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
				window.obj3379_onTap_runningActionsCount = window.obj3379_onTap_runningActionsCount - 1;

if (window.obj3379_onTap_runningActionsCount < 0) {
	window.obj3379_onTap_runningActionsCount = 0;
} else if (window.obj3379_onTap_runningActionsCount == 0) {
	obj3379_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3379_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3379_onTap_activeActionGroupIndex = -1;
		$("#obj3379").trigger("obj3379_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3379) {
				console.warn("de-queueing event obj3379." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3379").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3379_onTap_activeActionGroupIndex = 4;
	














































};
obj3391_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3391_onTap_activeActionGroupIndex = -1;
		$("#obj3391").trigger("obj3391_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3391) {
				console.warn("de-queueing event obj3391." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3391").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3391_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj3684
(function(){
	window.obj3391_onTap_runningActionsCount = obj3391_onTap_runningActionsCount + 1;


	var selector = "#obj3684";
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
					window.obj3391_onTap_runningActionsCount = window.obj3391_onTap_runningActionsCount - 1;

if (window.obj3391_onTap_runningActionsCount < 0) {
	window.obj3391_onTap_runningActionsCount = 0;
} else if (window.obj3391_onTap_runningActionsCount == 0) {
	obj3391_onTap_actionGroup1();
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
				window.obj3391_onTap_runningActionsCount = window.obj3391_onTap_runningActionsCount - 1;

if (window.obj3391_onTap_runningActionsCount < 0) {
	window.obj3391_onTap_runningActionsCount = 0;
} else if (window.obj3391_onTap_runningActionsCount == 0) {
	obj3391_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3391_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3391_onTap_activeActionGroupIndex = -1;
		$("#obj3391").trigger("obj3391_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3391) {
				console.warn("de-queueing event obj3391." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3391").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3391_onTap_activeActionGroupIndex = 1;
	







//	action: playMovie
//	target: obj3684 
playMovie_3394();
function playMovie_3394() {
	window.obj3391_onTap_runningActionsCount = obj3391_onTap_runningActionsCount + 1;

	var myVideo = $("#obj3684")[0];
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
		    window.obj3391_onTap_runningActionsCount = window.obj3391_onTap_runningActionsCount - 1;

if (window.obj3391_onTap_runningActionsCount < 0) {
	window.obj3391_onTap_runningActionsCount = 0;
} else if (window.obj3391_onTap_runningActionsCount == 0) {
	obj3391_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj3391_onTap_runningActionsCount = window.obj3391_onTap_runningActionsCount - 1;

if (window.obj3391_onTap_runningActionsCount < 0) {
	window.obj3391_onTap_runningActionsCount = 0;
} else if (window.obj3391_onTap_runningActionsCount == 0) {
	obj3391_onTap_actionGroup2();
}
	}
}






































};
obj3391_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3391_onTap_activeActionGroupIndex = -1;
		$("#obj3391").trigger("obj3391_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3391) {
				console.warn("de-queueing event obj3391." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3391").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3391_onTap_activeActionGroupIndex = 2;
	


//	action: show 
//	selector: #obj3385
(function(){
	window.obj3391_onTap_runningActionsCount = obj3391_onTap_runningActionsCount + 1;


	var selector = "#obj3385";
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
					window.obj3391_onTap_runningActionsCount = window.obj3391_onTap_runningActionsCount - 1;

if (window.obj3391_onTap_runningActionsCount < 0) {
	window.obj3391_onTap_runningActionsCount = 0;
} else if (window.obj3391_onTap_runningActionsCount == 0) {
	obj3391_onTap_actionGroup3();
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
				window.obj3391_onTap_runningActionsCount = window.obj3391_onTap_runningActionsCount - 1;

if (window.obj3391_onTap_runningActionsCount < 0) {
	window.obj3391_onTap_runningActionsCount = 0;
} else if (window.obj3391_onTap_runningActionsCount == 0) {
	obj3391_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3391_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3391_onTap_activeActionGroupIndex = -1;
		$("#obj3391").trigger("obj3391_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3391) {
				console.warn("de-queueing event obj3391." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3391").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3391_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj3391 
hide_3396();
function hide_3396() {
	var selector = "#obj3391";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3391_onTap_runningActionsCount = obj3391_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3391_onTap_runningActionsCount = window.obj3391_onTap_runningActionsCount - 1;

if (window.obj3391_onTap_runningActionsCount < 0) {
	window.obj3391_onTap_runningActionsCount = 0;
} else if (window.obj3391_onTap_runningActionsCount == 0) {
	obj3391_onTap_actionGroup4();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3396(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3391_onTap_runningActionsCount = window.obj3391_onTap_runningActionsCount - 1;

if (window.obj3391_onTap_runningActionsCount < 0) {
	window.obj3391_onTap_runningActionsCount = 0;
} else if (window.obj3391_onTap_runningActionsCount == 0) {
	obj3391_onTap_actionGroup4();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3391_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3391_onTap_activeActionGroupIndex = -1;
		$("#obj3391").trigger("obj3391_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3391) {
				console.warn("de-queueing event obj3391." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3391").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3391_onTap_activeActionGroupIndex = 4;
	














































};
obj3385_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3385_onTap_activeActionGroupIndex = -1;
		$("#obj3385").trigger("obj3385_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3385) {
				console.warn("de-queueing event obj3385." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3385").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3385_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj3391
(function(){
	window.obj3385_onTap_runningActionsCount = obj3385_onTap_runningActionsCount + 1;


	var selector = "#obj3391";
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
					window.obj3385_onTap_runningActionsCount = window.obj3385_onTap_runningActionsCount - 1;

if (window.obj3385_onTap_runningActionsCount < 0) {
	window.obj3385_onTap_runningActionsCount = 0;
} else if (window.obj3385_onTap_runningActionsCount == 0) {
	obj3385_onTap_actionGroup1();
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
				window.obj3385_onTap_runningActionsCount = window.obj3385_onTap_runningActionsCount - 1;

if (window.obj3385_onTap_runningActionsCount < 0) {
	window.obj3385_onTap_runningActionsCount = 0;
} else if (window.obj3385_onTap_runningActionsCount == 0) {
	obj3385_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3385_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3385_onTap_activeActionGroupIndex = -1;
		$("#obj3385").trigger("obj3385_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3385) {
				console.warn("de-queueing event obj3385." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3385").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3385_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj3385 
hide_3388();
function hide_3388() {
	var selector = "#obj3385";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3385_onTap_runningActionsCount = obj3385_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3385_onTap_runningActionsCount = window.obj3385_onTap_runningActionsCount - 1;

if (window.obj3385_onTap_runningActionsCount < 0) {
	window.obj3385_onTap_runningActionsCount = 0;
} else if (window.obj3385_onTap_runningActionsCount == 0) {
	obj3385_onTap_actionGroup2();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3388(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3385_onTap_runningActionsCount = window.obj3385_onTap_runningActionsCount - 1;

if (window.obj3385_onTap_runningActionsCount < 0) {
	window.obj3385_onTap_runningActionsCount = 0;
} else if (window.obj3385_onTap_runningActionsCount == 0) {
	obj3385_onTap_actionGroup2();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3385_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3385_onTap_activeActionGroupIndex = -1;
		$("#obj3385").trigger("obj3385_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3385) {
				console.warn("de-queueing event obj3385." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3385").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3385_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj3684 
hide_3389();
function hide_3389() {
	var selector = "#obj3684";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3385_onTap_runningActionsCount = obj3385_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3385_onTap_runningActionsCount = window.obj3385_onTap_runningActionsCount - 1;

if (window.obj3385_onTap_runningActionsCount < 0) {
	window.obj3385_onTap_runningActionsCount = 0;
} else if (window.obj3385_onTap_runningActionsCount == 0) {
	obj3385_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3389(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3385_onTap_runningActionsCount = window.obj3385_onTap_runningActionsCount - 1;

if (window.obj3385_onTap_runningActionsCount < 0) {
	window.obj3385_onTap_runningActionsCount = 0;
} else if (window.obj3385_onTap_runningActionsCount == 0) {
	obj3385_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}







//	action: stopMovie 
//	target: obj3684 
stopMovie_3390();
function stopMovie_3390() {
	window.obj3385_onTap_runningActionsCount = obj3385_onTap_runningActionsCount + 1;

	var myVideo = $("#obj3684")[0];
	myVideo.pause();
	window.obj3385_onTap_runningActionsCount = window.obj3385_onTap_runningActionsCount - 1;

if (window.obj3385_onTap_runningActionsCount < 0) {
	window.obj3385_onTap_runningActionsCount = 0;
} else if (window.obj3385_onTap_runningActionsCount == 0) {
	obj3385_onTap_actionGroup3();
}
}




































};
obj3385_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3385_onTap_activeActionGroupIndex = -1;
		$("#obj3385").trigger("obj3385_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3385) {
				console.warn("de-queueing event obj3385." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3385").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3385_onTap_activeActionGroupIndex = 3;
	














































};
obj3373_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3373_onTap_activeActionGroupIndex = -1;
		$("#obj3373").trigger("obj3373_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3373) {
				console.warn("de-queueing event obj3373." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3373").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3373_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3373 
hide_3375();
function hide_3375() {
	var selector = "#obj3373";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3373_onTap_runningActionsCount = obj3373_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3373_onTap_runningActionsCount = window.obj3373_onTap_runningActionsCount - 1;

if (window.obj3373_onTap_runningActionsCount < 0) {
	window.obj3373_onTap_runningActionsCount = 0;
} else if (window.obj3373_onTap_runningActionsCount == 0) {
	obj3373_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3375(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3373_onTap_runningActionsCount = window.obj3373_onTap_runningActionsCount - 1;

if (window.obj3373_onTap_runningActionsCount < 0) {
	window.obj3373_onTap_runningActionsCount = 0;
} else if (window.obj3373_onTap_runningActionsCount == 0) {
	obj3373_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: hide
//	selector: obj#obj3660 
hide_3377();
function hide_3377() {
	var selector = "#obj3660";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3373_onTap_runningActionsCount = obj3373_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3373_onTap_runningActionsCount = window.obj3373_onTap_runningActionsCount - 1;

if (window.obj3373_onTap_runningActionsCount < 0) {
	window.obj3373_onTap_runningActionsCount = 0;
} else if (window.obj3373_onTap_runningActionsCount == 0) {
	obj3373_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3377(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3373_onTap_runningActionsCount = window.obj3373_onTap_runningActionsCount - 1;

if (window.obj3373_onTap_runningActionsCount < 0) {
	window.obj3373_onTap_runningActionsCount = 0;
} else if (window.obj3373_onTap_runningActionsCount == 0) {
	obj3373_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: show 
//	selector: #obj3379
(function(){
	window.obj3373_onTap_runningActionsCount = obj3373_onTap_runningActionsCount + 1;


	var selector = "#obj3379";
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
					window.obj3373_onTap_runningActionsCount = window.obj3373_onTap_runningActionsCount - 1;

if (window.obj3373_onTap_runningActionsCount < 0) {
	window.obj3373_onTap_runningActionsCount = 0;
} else if (window.obj3373_onTap_runningActionsCount == 0) {
	obj3373_onTap_actionGroup1();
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
				window.obj3373_onTap_runningActionsCount = window.obj3373_onTap_runningActionsCount - 1;

if (window.obj3373_onTap_runningActionsCount < 0) {
	window.obj3373_onTap_runningActionsCount = 0;
} else if (window.obj3373_onTap_runningActionsCount == 0) {
	obj3373_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3373_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3373_onTap_activeActionGroupIndex = -1;
		$("#obj3373").trigger("obj3373_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3373) {
				console.warn("de-queueing event obj3373." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3373").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3373_onTap_activeActionGroupIndex = 1;
	


//	action: show 
//	selector: #obj2358
(function(){
	window.obj3373_onTap_runningActionsCount = obj3373_onTap_runningActionsCount + 1;


	var selector = "#obj2358";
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
					window.obj3373_onTap_runningActionsCount = window.obj3373_onTap_runningActionsCount - 1;

if (window.obj3373_onTap_runningActionsCount < 0) {
	window.obj3373_onTap_runningActionsCount = 0;
} else if (window.obj3373_onTap_runningActionsCount == 0) {
	obj3373_onTap_actionGroup2();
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
				window.obj3373_onTap_runningActionsCount = window.obj3373_onTap_runningActionsCount - 1;

if (window.obj3373_onTap_runningActionsCount < 0) {
	window.obj3373_onTap_runningActionsCount = 0;
} else if (window.obj3373_onTap_runningActionsCount == 0) {
	obj3373_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3373_onTap_actionGroup2 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3373_onTap_activeActionGroupIndex = -1;
		$("#obj3373").trigger("obj3373_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3373) {
				console.warn("de-queueing event obj3373." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3373").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3373_onTap_activeActionGroupIndex = 2;
	














































};
obj3404_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3404_onTap_activeActionGroupIndex = -1;
		$("#obj3404").trigger("obj3404_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3404) {
				console.warn("de-queueing event obj3404." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3404").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3404_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3406();
function goToPage_3406() {
	window.obj3404_onTap_runningActionsCount = obj3404_onTap_runningActionsCount + 1;

	$("#anchor81")[0].click();
	window.obj3404_onTap_runningActionsCount = window.obj3404_onTap_runningActionsCount - 1;

if (window.obj3404_onTap_runningActionsCount < 0) {
	window.obj3404_onTap_runningActionsCount = 0;
} else if (window.obj3404_onTap_runningActionsCount == 0) {
	obj3404_onTap_actionGroup1();
}
}













































};
obj3404_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3404_onTap_activeActionGroupIndex = -1;
		$("#obj3404").trigger("obj3404_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3404) {
				console.warn("de-queueing event obj3404." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3404").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3404_onTap_activeActionGroupIndex = 1;
	














































};
obj3400_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3400_onTap_activeActionGroupIndex = -1;
		$("#obj3400").trigger("obj3400_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3400) {
				console.warn("de-queueing event obj3400." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3400").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3400_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3403();
function goToPage_3403() {
	window.obj3400_onTap_runningActionsCount = obj3400_onTap_runningActionsCount + 1;

	$("#anchor82")[0].click();
	window.obj3400_onTap_runningActionsCount = window.obj3400_onTap_runningActionsCount - 1;

if (window.obj3400_onTap_runningActionsCount < 0) {
	window.obj3400_onTap_runningActionsCount = 0;
} else if (window.obj3400_onTap_runningActionsCount == 0) {
	obj3400_onTap_actionGroup1();
}
}













































};
obj3400_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3400_onTap_activeActionGroupIndex = -1;
		$("#obj3400").trigger("obj3400_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3400) {
				console.warn("de-queueing event obj3400." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3400").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3400_onTap_activeActionGroupIndex = 1;
	














































};
obj3370_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3370_onTap_activeActionGroupIndex = -1;
		$("#obj3370").trigger("obj3370_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3370) {
				console.warn("de-queueing event obj3370." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3370").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3370_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3372();
function goToPage_3372() {
	window.obj3370_onTap_runningActionsCount = obj3370_onTap_runningActionsCount + 1;

	$("#anchor83")[0].click();
	window.obj3370_onTap_runningActionsCount = window.obj3370_onTap_runningActionsCount - 1;

if (window.obj3370_onTap_runningActionsCount < 0) {
	window.obj3370_onTap_runningActionsCount = 0;
} else if (window.obj3370_onTap_runningActionsCount == 0) {
	obj3370_onTap_actionGroup1();
}
}













































};
obj3370_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3370_onTap_activeActionGroupIndex = -1;
		$("#obj3370").trigger("obj3370_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3370) {
				console.warn("de-queueing event obj3370." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3370").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3370_onTap_activeActionGroupIndex = 1;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		
















































































































































































/*
 *
 *   obj3366: Event Touch Down
 *
 */

$("#obj3366").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3366_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3366_onTap is still running");
	return;
}
var obj3366_onTap_runningActionsCount = 0;
var obj3366_onTap_loopCount = 0;
obj3366_onTap_actionGroup0();
});


















/*
 *
 *   obj3379: Event Touch Down
 *
 */

$("#obj3379").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3379_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3379_onTap is still running");
	return;
}
var obj3379_onTap_runningActionsCount = 0;
var obj3379_onTap_loopCount = 0;
obj3379_onTap_actionGroup0();
});





































/*
 *
 *   obj3391: Event Touch Down
 *
 */

$("#obj3391").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3391_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3391_onTap is still running");
	return;
}
var obj3391_onTap_runningActionsCount = 0;
var obj3391_onTap_loopCount = 0;
obj3391_onTap_actionGroup0();
});


















/*
 *
 *   obj3385: Event Touch Down
 *
 */

$("#obj3385").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3385_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3385_onTap is still running");
	return;
}
var obj3385_onTap_runningActionsCount = 0;
var obj3385_onTap_loopCount = 0;
obj3385_onTap_actionGroup0();
});


















/*
 *
 *   obj3373: Event Touch Down
 *
 */

$("#obj3373").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3373_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3373_onTap is still running");
	return;
}
var obj3373_onTap_runningActionsCount = 0;
var obj3373_onTap_loopCount = 0;
obj3373_onTap_actionGroup0();
});


















/*
 *
 *   obj3404: Event Touch Down
 *
 */

$("#obj3404").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3404_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3404_onTap is still running");
	return;
}
var obj3404_onTap_runningActionsCount = 0;
var obj3404_onTap_loopCount = 0;
obj3404_onTap_actionGroup0();
});


















/*
 *
 *   obj3400: Event Touch Down
 *
 */

$("#obj3400").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3400_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3400_onTap is still running");
	return;
}
var obj3400_onTap_runningActionsCount = 0;
var obj3400_onTap_loopCount = 0;
obj3400_onTap_actionGroup0();
});


















/*
 *
 *   obj3370: Event Touch Down
 *
 */

$("#obj3370").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3370_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3370_onTap is still running");
	return;
}
var obj3370_onTap_runningActionsCount = 0;
var obj3370_onTap_loopCount = 0;
obj3370_onTap_actionGroup0();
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
	
$("#obj2996").trigger('SCEventShow');
$("#obj2301").trigger('SCEventShow');
$("#obj2303").trigger('SCEventShow');
$("#obj2358").trigger('SCEventShow');
$("#obj2305").trigger('SCEventShow');
$("#obj2307").trigger('SCEventShow');
$("#obj3407").trigger('SCEventShow');
$("#obj3366").trigger('SCEventShow');
$("#obj3379").trigger('SCEventShow');
$("#obj3397").trigger('SCEventShow');
$("#obj3391").trigger('SCEventShow');
$("#obj3404").trigger('SCEventShow');
$("#obj3400").trigger('SCEventShow');
$("#obj3370").trigger('SCEventShow');
	

});