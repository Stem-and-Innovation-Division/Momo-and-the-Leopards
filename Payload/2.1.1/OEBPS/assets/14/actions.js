pubcoder.projectID = pubcoder.projectID || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.id = pubcoder.project.id || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.title = pubcoder.project.title || "Momo and the Leopards";
pubcoder.page.id = pubcoder.page.id || 2454;
pubcoder.page.title = pubcoder.page.title || "Page 13";
pubcoder.page.number = pubcoder.page.number || 14;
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
var obj3538_onTap_activeActionGroupIndex = -1;
var obj3538_onTap_runningActionsCount = 0;
var obj3538_onTap_loopCount = 0;
var obj3551_onTap_activeActionGroupIndex = -1;
var obj3551_onTap_runningActionsCount = 0;
var obj3551_onTap_loopCount = 0;
var obj3563_onTap_activeActionGroupIndex = -1;
var obj3563_onTap_runningActionsCount = 0;
var obj3563_onTap_loopCount = 0;
var obj3557_onTap_activeActionGroupIndex = -1;
var obj3557_onTap_runningActionsCount = 0;
var obj3557_onTap_loopCount = 0;
var obj3545_onTap_activeActionGroupIndex = -1;
var obj3545_onTap_runningActionsCount = 0;
var obj3545_onTap_loopCount = 0;
var obj3576_onTap_activeActionGroupIndex = -1;
var obj3576_onTap_runningActionsCount = 0;
var obj3576_onTap_loopCount = 0;
var obj3572_onTap_activeActionGroupIndex = -1;
var obj3572_onTap_runningActionsCount = 0;
var obj3572_onTap_loopCount = 0;
var obj3542_onTap_activeActionGroupIndex = -1;
var obj3542_onTap_runningActionsCount = 0;
var obj3542_onTap_loopCount = 0;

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
		
obj3538_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3538_onTap_activeActionGroupIndex = -1;
		$("#obj3538").trigger("obj3538_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3538) {
				console.warn("de-queueing event obj3538." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3538").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3538_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3541();
function goToPage_3541() {
	window.obj3538_onTap_runningActionsCount = obj3538_onTap_runningActionsCount + 1;

	$("#anchor108")[0].click();
	window.obj3538_onTap_runningActionsCount = window.obj3538_onTap_runningActionsCount - 1;

if (window.obj3538_onTap_runningActionsCount < 0) {
	window.obj3538_onTap_runningActionsCount = 0;
} else if (window.obj3538_onTap_runningActionsCount == 0) {
	obj3538_onTap_actionGroup1();
}
}













































};
obj3538_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3538_onTap_activeActionGroupIndex = -1;
		$("#obj3538").trigger("obj3538_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3538) {
				console.warn("de-queueing event obj3538." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3538").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3538_onTap_activeActionGroupIndex = 1;
	














































};
obj3551_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3551_onTap_activeActionGroupIndex = -1;
		$("#obj3551").trigger("obj3551_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3551) {
				console.warn("de-queueing event obj3551." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3551").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3551_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3551 
hide_3553();
function hide_3553() {
	var selector = "#obj3551";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3551_onTap_runningActionsCount = obj3551_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3551_onTap_runningActionsCount = window.obj3551_onTap_runningActionsCount - 1;

if (window.obj3551_onTap_runningActionsCount < 0) {
	window.obj3551_onTap_runningActionsCount = 0;
} else if (window.obj3551_onTap_runningActionsCount == 0) {
	obj3551_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3553(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3551_onTap_runningActionsCount = window.obj3551_onTap_runningActionsCount - 1;

if (window.obj3551_onTap_runningActionsCount < 0) {
	window.obj3551_onTap_runningActionsCount = 0;
} else if (window.obj3551_onTap_runningActionsCount == 0) {
	obj3551_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3551_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3551_onTap_activeActionGroupIndex = -1;
		$("#obj3551").trigger("obj3551_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3551) {
				console.warn("de-queueing event obj3551." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3551").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3551_onTap_activeActionGroupIndex = 1;
	


//	action: show 
//	selector: #obj3545
(function(){
	window.obj3551_onTap_runningActionsCount = obj3551_onTap_runningActionsCount + 1;


	var selector = "#obj3545";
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
					window.obj3551_onTap_runningActionsCount = window.obj3551_onTap_runningActionsCount - 1;

if (window.obj3551_onTap_runningActionsCount < 0) {
	window.obj3551_onTap_runningActionsCount = 0;
} else if (window.obj3551_onTap_runningActionsCount == 0) {
	obj3551_onTap_actionGroup2();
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
				window.obj3551_onTap_runningActionsCount = window.obj3551_onTap_runningActionsCount - 1;

if (window.obj3551_onTap_runningActionsCount < 0) {
	window.obj3551_onTap_runningActionsCount = 0;
} else if (window.obj3551_onTap_runningActionsCount == 0) {
	obj3551_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3551_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3551_onTap_activeActionGroupIndex = -1;
		$("#obj3551").trigger("obj3551_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3551) {
				console.warn("de-queueing event obj3551." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3551").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3551_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj2546 
hide_3555();
function hide_3555() {
	var selector = "#obj2546";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3551_onTap_runningActionsCount = obj3551_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3551_onTap_runningActionsCount = window.obj3551_onTap_runningActionsCount - 1;

if (window.obj3551_onTap_runningActionsCount < 0) {
	window.obj3551_onTap_runningActionsCount = 0;
} else if (window.obj3551_onTap_runningActionsCount == 0) {
	obj3551_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3555(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3551_onTap_runningActionsCount = window.obj3551_onTap_runningActionsCount - 1;

if (window.obj3551_onTap_runningActionsCount < 0) {
	window.obj3551_onTap_runningActionsCount = 0;
} else if (window.obj3551_onTap_runningActionsCount == 0) {
	obj3551_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3551_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3551_onTap_activeActionGroupIndex = -1;
		$("#obj3551").trigger("obj3551_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3551) {
				console.warn("de-queueing event obj3551." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3551").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3551_onTap_activeActionGroupIndex = 3;
	


//	action: show 
//	selector: #obj3670
(function(){
	window.obj3551_onTap_runningActionsCount = obj3551_onTap_runningActionsCount + 1;


	var selector = "#obj3670";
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
					window.obj3551_onTap_runningActionsCount = window.obj3551_onTap_runningActionsCount - 1;

if (window.obj3551_onTap_runningActionsCount < 0) {
	window.obj3551_onTap_runningActionsCount = 0;
} else if (window.obj3551_onTap_runningActionsCount == 0) {
	obj3551_onTap_actionGroup4();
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
				window.obj3551_onTap_runningActionsCount = window.obj3551_onTap_runningActionsCount - 1;

if (window.obj3551_onTap_runningActionsCount < 0) {
	window.obj3551_onTap_runningActionsCount = 0;
} else if (window.obj3551_onTap_runningActionsCount == 0) {
	obj3551_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3551_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3551_onTap_activeActionGroupIndex = -1;
		$("#obj3551").trigger("obj3551_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3551) {
				console.warn("de-queueing event obj3551." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3551").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3551_onTap_activeActionGroupIndex = 4;
	














































};
obj3563_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3563_onTap_activeActionGroupIndex = -1;
		$("#obj3563").trigger("obj3563_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3563) {
				console.warn("de-queueing event obj3563." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3563").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3563_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj3696
(function(){
	window.obj3563_onTap_runningActionsCount = obj3563_onTap_runningActionsCount + 1;


	var selector = "#obj3696";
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
					window.obj3563_onTap_runningActionsCount = window.obj3563_onTap_runningActionsCount - 1;

if (window.obj3563_onTap_runningActionsCount < 0) {
	window.obj3563_onTap_runningActionsCount = 0;
} else if (window.obj3563_onTap_runningActionsCount == 0) {
	obj3563_onTap_actionGroup1();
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
				window.obj3563_onTap_runningActionsCount = window.obj3563_onTap_runningActionsCount - 1;

if (window.obj3563_onTap_runningActionsCount < 0) {
	window.obj3563_onTap_runningActionsCount = 0;
} else if (window.obj3563_onTap_runningActionsCount == 0) {
	obj3563_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3563_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3563_onTap_activeActionGroupIndex = -1;
		$("#obj3563").trigger("obj3563_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3563) {
				console.warn("de-queueing event obj3563." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3563").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3563_onTap_activeActionGroupIndex = 1;
	







//	action: playMovie
//	target: obj3696 
playMovie_3566();
function playMovie_3566() {
	window.obj3563_onTap_runningActionsCount = obj3563_onTap_runningActionsCount + 1;

	var myVideo = $("#obj3696")[0];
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
		    window.obj3563_onTap_runningActionsCount = window.obj3563_onTap_runningActionsCount - 1;

if (window.obj3563_onTap_runningActionsCount < 0) {
	window.obj3563_onTap_runningActionsCount = 0;
} else if (window.obj3563_onTap_runningActionsCount == 0) {
	obj3563_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj3563_onTap_runningActionsCount = window.obj3563_onTap_runningActionsCount - 1;

if (window.obj3563_onTap_runningActionsCount < 0) {
	window.obj3563_onTap_runningActionsCount = 0;
} else if (window.obj3563_onTap_runningActionsCount == 0) {
	obj3563_onTap_actionGroup2();
}
	}
}






































};
obj3563_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3563_onTap_activeActionGroupIndex = -1;
		$("#obj3563").trigger("obj3563_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3563) {
				console.warn("de-queueing event obj3563." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3563").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3563_onTap_activeActionGroupIndex = 2;
	


//	action: show 
//	selector: #obj3557
(function(){
	window.obj3563_onTap_runningActionsCount = obj3563_onTap_runningActionsCount + 1;


	var selector = "#obj3557";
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
					window.obj3563_onTap_runningActionsCount = window.obj3563_onTap_runningActionsCount - 1;

if (window.obj3563_onTap_runningActionsCount < 0) {
	window.obj3563_onTap_runningActionsCount = 0;
} else if (window.obj3563_onTap_runningActionsCount == 0) {
	obj3563_onTap_actionGroup3();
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
				window.obj3563_onTap_runningActionsCount = window.obj3563_onTap_runningActionsCount - 1;

if (window.obj3563_onTap_runningActionsCount < 0) {
	window.obj3563_onTap_runningActionsCount = 0;
} else if (window.obj3563_onTap_runningActionsCount == 0) {
	obj3563_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3563_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3563_onTap_activeActionGroupIndex = -1;
		$("#obj3563").trigger("obj3563_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3563) {
				console.warn("de-queueing event obj3563." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3563").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3563_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj3563 
hide_3568();
function hide_3568() {
	var selector = "#obj3563";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3563_onTap_runningActionsCount = obj3563_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3563_onTap_runningActionsCount = window.obj3563_onTap_runningActionsCount - 1;

if (window.obj3563_onTap_runningActionsCount < 0) {
	window.obj3563_onTap_runningActionsCount = 0;
} else if (window.obj3563_onTap_runningActionsCount == 0) {
	obj3563_onTap_actionGroup4();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3568(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3563_onTap_runningActionsCount = window.obj3563_onTap_runningActionsCount - 1;

if (window.obj3563_onTap_runningActionsCount < 0) {
	window.obj3563_onTap_runningActionsCount = 0;
} else if (window.obj3563_onTap_runningActionsCount == 0) {
	obj3563_onTap_actionGroup4();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3563_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3563_onTap_activeActionGroupIndex = -1;
		$("#obj3563").trigger("obj3563_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3563) {
				console.warn("de-queueing event obj3563." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3563").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3563_onTap_activeActionGroupIndex = 4;
	














































};
obj3557_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3557_onTap_activeActionGroupIndex = -1;
		$("#obj3557").trigger("obj3557_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3557) {
				console.warn("de-queueing event obj3557." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3557").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3557_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj3563
(function(){
	window.obj3557_onTap_runningActionsCount = obj3557_onTap_runningActionsCount + 1;


	var selector = "#obj3563";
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
					window.obj3557_onTap_runningActionsCount = window.obj3557_onTap_runningActionsCount - 1;

if (window.obj3557_onTap_runningActionsCount < 0) {
	window.obj3557_onTap_runningActionsCount = 0;
} else if (window.obj3557_onTap_runningActionsCount == 0) {
	obj3557_onTap_actionGroup1();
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
				window.obj3557_onTap_runningActionsCount = window.obj3557_onTap_runningActionsCount - 1;

if (window.obj3557_onTap_runningActionsCount < 0) {
	window.obj3557_onTap_runningActionsCount = 0;
} else if (window.obj3557_onTap_runningActionsCount == 0) {
	obj3557_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3557_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3557_onTap_activeActionGroupIndex = -1;
		$("#obj3557").trigger("obj3557_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3557) {
				console.warn("de-queueing event obj3557." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3557").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3557_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj3557 
hide_3560();
function hide_3560() {
	var selector = "#obj3557";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3557_onTap_runningActionsCount = obj3557_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3557_onTap_runningActionsCount = window.obj3557_onTap_runningActionsCount - 1;

if (window.obj3557_onTap_runningActionsCount < 0) {
	window.obj3557_onTap_runningActionsCount = 0;
} else if (window.obj3557_onTap_runningActionsCount == 0) {
	obj3557_onTap_actionGroup2();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3560(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3557_onTap_runningActionsCount = window.obj3557_onTap_runningActionsCount - 1;

if (window.obj3557_onTap_runningActionsCount < 0) {
	window.obj3557_onTap_runningActionsCount = 0;
} else if (window.obj3557_onTap_runningActionsCount == 0) {
	obj3557_onTap_actionGroup2();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3557_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3557_onTap_activeActionGroupIndex = -1;
		$("#obj3557").trigger("obj3557_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3557) {
				console.warn("de-queueing event obj3557." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3557").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3557_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj3696 
hide_3561();
function hide_3561() {
	var selector = "#obj3696";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3557_onTap_runningActionsCount = obj3557_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3557_onTap_runningActionsCount = window.obj3557_onTap_runningActionsCount - 1;

if (window.obj3557_onTap_runningActionsCount < 0) {
	window.obj3557_onTap_runningActionsCount = 0;
} else if (window.obj3557_onTap_runningActionsCount == 0) {
	obj3557_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3561(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3557_onTap_runningActionsCount = window.obj3557_onTap_runningActionsCount - 1;

if (window.obj3557_onTap_runningActionsCount < 0) {
	window.obj3557_onTap_runningActionsCount = 0;
} else if (window.obj3557_onTap_runningActionsCount == 0) {
	obj3557_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}







//	action: stopMovie 
//	target: obj3696 
stopMovie_3562();
function stopMovie_3562() {
	window.obj3557_onTap_runningActionsCount = obj3557_onTap_runningActionsCount + 1;

	var myVideo = $("#obj3696")[0];
	myVideo.pause();
	window.obj3557_onTap_runningActionsCount = window.obj3557_onTap_runningActionsCount - 1;

if (window.obj3557_onTap_runningActionsCount < 0) {
	window.obj3557_onTap_runningActionsCount = 0;
} else if (window.obj3557_onTap_runningActionsCount == 0) {
	obj3557_onTap_actionGroup3();
}
}




































};
obj3557_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3557_onTap_activeActionGroupIndex = -1;
		$("#obj3557").trigger("obj3557_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3557) {
				console.warn("de-queueing event obj3557." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3557").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3557_onTap_activeActionGroupIndex = 3;
	














































};
obj3545_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3545_onTap_activeActionGroupIndex = -1;
		$("#obj3545").trigger("obj3545_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3545) {
				console.warn("de-queueing event obj3545." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3545").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3545_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3545 
hide_3547();
function hide_3547() {
	var selector = "#obj3545";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3545_onTap_runningActionsCount = obj3545_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3545_onTap_runningActionsCount = window.obj3545_onTap_runningActionsCount - 1;

if (window.obj3545_onTap_runningActionsCount < 0) {
	window.obj3545_onTap_runningActionsCount = 0;
} else if (window.obj3545_onTap_runningActionsCount == 0) {
	obj3545_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3547(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3545_onTap_runningActionsCount = window.obj3545_onTap_runningActionsCount - 1;

if (window.obj3545_onTap_runningActionsCount < 0) {
	window.obj3545_onTap_runningActionsCount = 0;
} else if (window.obj3545_onTap_runningActionsCount == 0) {
	obj3545_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: hide
//	selector: obj#obj3670 
hide_3549();
function hide_3549() {
	var selector = "#obj3670";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3545_onTap_runningActionsCount = obj3545_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3545_onTap_runningActionsCount = window.obj3545_onTap_runningActionsCount - 1;

if (window.obj3545_onTap_runningActionsCount < 0) {
	window.obj3545_onTap_runningActionsCount = 0;
} else if (window.obj3545_onTap_runningActionsCount == 0) {
	obj3545_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3549(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3545_onTap_runningActionsCount = window.obj3545_onTap_runningActionsCount - 1;

if (window.obj3545_onTap_runningActionsCount < 0) {
	window.obj3545_onTap_runningActionsCount = 0;
} else if (window.obj3545_onTap_runningActionsCount == 0) {
	obj3545_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: show 
//	selector: #obj3551
(function(){
	window.obj3545_onTap_runningActionsCount = obj3545_onTap_runningActionsCount + 1;


	var selector = "#obj3551";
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
					window.obj3545_onTap_runningActionsCount = window.obj3545_onTap_runningActionsCount - 1;

if (window.obj3545_onTap_runningActionsCount < 0) {
	window.obj3545_onTap_runningActionsCount = 0;
} else if (window.obj3545_onTap_runningActionsCount == 0) {
	obj3545_onTap_actionGroup1();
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
				window.obj3545_onTap_runningActionsCount = window.obj3545_onTap_runningActionsCount - 1;

if (window.obj3545_onTap_runningActionsCount < 0) {
	window.obj3545_onTap_runningActionsCount = 0;
} else if (window.obj3545_onTap_runningActionsCount == 0) {
	obj3545_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3545_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3545_onTap_activeActionGroupIndex = -1;
		$("#obj3545").trigger("obj3545_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3545) {
				console.warn("de-queueing event obj3545." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3545").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3545_onTap_activeActionGroupIndex = 1;
	


//	action: show 
//	selector: #obj2546
(function(){
	window.obj3545_onTap_runningActionsCount = obj3545_onTap_runningActionsCount + 1;


	var selector = "#obj2546";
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
					window.obj3545_onTap_runningActionsCount = window.obj3545_onTap_runningActionsCount - 1;

if (window.obj3545_onTap_runningActionsCount < 0) {
	window.obj3545_onTap_runningActionsCount = 0;
} else if (window.obj3545_onTap_runningActionsCount == 0) {
	obj3545_onTap_actionGroup2();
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
				window.obj3545_onTap_runningActionsCount = window.obj3545_onTap_runningActionsCount - 1;

if (window.obj3545_onTap_runningActionsCount < 0) {
	window.obj3545_onTap_runningActionsCount = 0;
} else if (window.obj3545_onTap_runningActionsCount == 0) {
	obj3545_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3545_onTap_actionGroup2 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3545_onTap_activeActionGroupIndex = -1;
		$("#obj3545").trigger("obj3545_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3545) {
				console.warn("de-queueing event obj3545." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3545").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3545_onTap_activeActionGroupIndex = 2;
	














































};
obj3576_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3576_onTap_activeActionGroupIndex = -1;
		$("#obj3576").trigger("obj3576_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3576) {
				console.warn("de-queueing event obj3576." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3576").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3576_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3578();
function goToPage_3578() {
	window.obj3576_onTap_runningActionsCount = obj3576_onTap_runningActionsCount + 1;

	$("#anchor109")[0].click();
	window.obj3576_onTap_runningActionsCount = window.obj3576_onTap_runningActionsCount - 1;

if (window.obj3576_onTap_runningActionsCount < 0) {
	window.obj3576_onTap_runningActionsCount = 0;
} else if (window.obj3576_onTap_runningActionsCount == 0) {
	obj3576_onTap_actionGroup1();
}
}













































};
obj3576_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3576_onTap_activeActionGroupIndex = -1;
		$("#obj3576").trigger("obj3576_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3576) {
				console.warn("de-queueing event obj3576." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3576").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3576_onTap_activeActionGroupIndex = 1;
	














































};
obj3572_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3572_onTap_activeActionGroupIndex = -1;
		$("#obj3572").trigger("obj3572_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3572) {
				console.warn("de-queueing event obj3572." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3572").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3572_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3575();
function goToPage_3575() {
	window.obj3572_onTap_runningActionsCount = obj3572_onTap_runningActionsCount + 1;

	$("#anchor110")[0].click();
	window.obj3572_onTap_runningActionsCount = window.obj3572_onTap_runningActionsCount - 1;

if (window.obj3572_onTap_runningActionsCount < 0) {
	window.obj3572_onTap_runningActionsCount = 0;
} else if (window.obj3572_onTap_runningActionsCount == 0) {
	obj3572_onTap_actionGroup1();
}
}













































};
obj3572_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3572_onTap_activeActionGroupIndex = -1;
		$("#obj3572").trigger("obj3572_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3572) {
				console.warn("de-queueing event obj3572." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3572").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3572_onTap_activeActionGroupIndex = 1;
	














































};
obj3542_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3542_onTap_activeActionGroupIndex = -1;
		$("#obj3542").trigger("obj3542_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3542) {
				console.warn("de-queueing event obj3542." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3542").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3542_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3544();
function goToPage_3544() {
	window.obj3542_onTap_runningActionsCount = obj3542_onTap_runningActionsCount + 1;

	$("#anchor111")[0].click();
	window.obj3542_onTap_runningActionsCount = window.obj3542_onTap_runningActionsCount - 1;

if (window.obj3542_onTap_runningActionsCount < 0) {
	window.obj3542_onTap_runningActionsCount = 0;
} else if (window.obj3542_onTap_runningActionsCount == 0) {
	obj3542_onTap_actionGroup1();
}
}













































};
obj3542_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3542_onTap_activeActionGroupIndex = -1;
		$("#obj3542").trigger("obj3542_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3542) {
				console.warn("de-queueing event obj3542." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3542").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3542_onTap_activeActionGroupIndex = 1;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		
















































































































































































/*
 *
 *   obj3538: Event Touch Down
 *
 */

$("#obj3538").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3538_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3538_onTap is still running");
	return;
}
var obj3538_onTap_runningActionsCount = 0;
var obj3538_onTap_loopCount = 0;
obj3538_onTap_actionGroup0();
});


















/*
 *
 *   obj3551: Event Touch Down
 *
 */

$("#obj3551").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3551_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3551_onTap is still running");
	return;
}
var obj3551_onTap_runningActionsCount = 0;
var obj3551_onTap_loopCount = 0;
obj3551_onTap_actionGroup0();
});





































/*
 *
 *   obj3563: Event Touch Down
 *
 */

$("#obj3563").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3563_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3563_onTap is still running");
	return;
}
var obj3563_onTap_runningActionsCount = 0;
var obj3563_onTap_loopCount = 0;
obj3563_onTap_actionGroup0();
});


















/*
 *
 *   obj3557: Event Touch Down
 *
 */

$("#obj3557").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3557_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3557_onTap is still running");
	return;
}
var obj3557_onTap_runningActionsCount = 0;
var obj3557_onTap_loopCount = 0;
obj3557_onTap_actionGroup0();
});


















/*
 *
 *   obj3545: Event Touch Down
 *
 */

$("#obj3545").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3545_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3545_onTap is still running");
	return;
}
var obj3545_onTap_runningActionsCount = 0;
var obj3545_onTap_loopCount = 0;
obj3545_onTap_actionGroup0();
});


















/*
 *
 *   obj3576: Event Touch Down
 *
 */

$("#obj3576").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3576_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3576_onTap is still running");
	return;
}
var obj3576_onTap_runningActionsCount = 0;
var obj3576_onTap_loopCount = 0;
obj3576_onTap_actionGroup0();
});


















/*
 *
 *   obj3572: Event Touch Down
 *
 */

$("#obj3572").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3572_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3572_onTap is still running");
	return;
}
var obj3572_onTap_runningActionsCount = 0;
var obj3572_onTap_loopCount = 0;
obj3572_onTap_actionGroup0();
});


















/*
 *
 *   obj3542: Event Touch Down
 *
 */

$("#obj3542").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3542_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3542_onTap is still running");
	return;
}
var obj3542_onTap_runningActionsCount = 0;
var obj3542_onTap_loopCount = 0;
obj3542_onTap_actionGroup0();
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
	
$("#obj3008").trigger('SCEventShow');
$("#obj2489").trigger('SCEventShow');
$("#obj2491").trigger('SCEventShow');
$("#obj2546").trigger('SCEventShow');
$("#obj2493").trigger('SCEventShow');
$("#obj2495").trigger('SCEventShow');
$("#obj3579").trigger('SCEventShow');
$("#obj3538").trigger('SCEventShow');
$("#obj3551").trigger('SCEventShow');
$("#obj3569").trigger('SCEventShow');
$("#obj3563").trigger('SCEventShow');
$("#obj3576").trigger('SCEventShow');
$("#obj3572").trigger('SCEventShow');
$("#obj3542").trigger('SCEventShow');
	

});