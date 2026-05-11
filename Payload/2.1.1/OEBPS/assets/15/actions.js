pubcoder.projectID = pubcoder.projectID || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.id = pubcoder.project.id || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.title = pubcoder.project.title || "Momo and the Leopards";
pubcoder.page.id = pubcoder.page.id || 2501;
pubcoder.page.title = pubcoder.page.title || "Page 14";
pubcoder.page.number = pubcoder.page.number || 15;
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
var obj3581_onTap_activeActionGroupIndex = -1;
var obj3581_onTap_runningActionsCount = 0;
var obj3581_onTap_loopCount = 0;
var obj3594_onTap_activeActionGroupIndex = -1;
var obj3594_onTap_runningActionsCount = 0;
var obj3594_onTap_loopCount = 0;
var obj3606_onTap_activeActionGroupIndex = -1;
var obj3606_onTap_runningActionsCount = 0;
var obj3606_onTap_loopCount = 0;
var obj3600_onTap_activeActionGroupIndex = -1;
var obj3600_onTap_runningActionsCount = 0;
var obj3600_onTap_loopCount = 0;
var obj3588_onTap_activeActionGroupIndex = -1;
var obj3588_onTap_runningActionsCount = 0;
var obj3588_onTap_loopCount = 0;
var obj3619_onTap_activeActionGroupIndex = -1;
var obj3619_onTap_runningActionsCount = 0;
var obj3619_onTap_loopCount = 0;
var obj3615_onTap_activeActionGroupIndex = -1;
var obj3615_onTap_runningActionsCount = 0;
var obj3615_onTap_loopCount = 0;
var obj3585_onTap_activeActionGroupIndex = -1;
var obj3585_onTap_runningActionsCount = 0;
var obj3585_onTap_loopCount = 0;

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
		
obj3581_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3581_onTap_activeActionGroupIndex = -1;
		$("#obj3581").trigger("obj3581_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3581) {
				console.warn("de-queueing event obj3581." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3581").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3581_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3584();
function goToPage_3584() {
	window.obj3581_onTap_runningActionsCount = obj3581_onTap_runningActionsCount + 1;

	$("#anchor115")[0].click();
	window.obj3581_onTap_runningActionsCount = window.obj3581_onTap_runningActionsCount - 1;

if (window.obj3581_onTap_runningActionsCount < 0) {
	window.obj3581_onTap_runningActionsCount = 0;
} else if (window.obj3581_onTap_runningActionsCount == 0) {
	obj3581_onTap_actionGroup1();
}
}













































};
obj3581_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3581_onTap_activeActionGroupIndex = -1;
		$("#obj3581").trigger("obj3581_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3581) {
				console.warn("de-queueing event obj3581." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3581").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3581_onTap_activeActionGroupIndex = 1;
	














































};
obj3594_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3594_onTap_activeActionGroupIndex = -1;
		$("#obj3594").trigger("obj3594_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3594) {
				console.warn("de-queueing event obj3594." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3594").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3594_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3594 
hide_3596();
function hide_3596() {
	var selector = "#obj3594";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3594_onTap_runningActionsCount = obj3594_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3594_onTap_runningActionsCount = window.obj3594_onTap_runningActionsCount - 1;

if (window.obj3594_onTap_runningActionsCount < 0) {
	window.obj3594_onTap_runningActionsCount = 0;
} else if (window.obj3594_onTap_runningActionsCount == 0) {
	obj3594_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3596(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3594_onTap_runningActionsCount = window.obj3594_onTap_runningActionsCount - 1;

if (window.obj3594_onTap_runningActionsCount < 0) {
	window.obj3594_onTap_runningActionsCount = 0;
} else if (window.obj3594_onTap_runningActionsCount == 0) {
	obj3594_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3594_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3594_onTap_activeActionGroupIndex = -1;
		$("#obj3594").trigger("obj3594_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3594) {
				console.warn("de-queueing event obj3594." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3594").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3594_onTap_activeActionGroupIndex = 1;
	


//	action: show 
//	selector: #obj3588
(function(){
	window.obj3594_onTap_runningActionsCount = obj3594_onTap_runningActionsCount + 1;


	var selector = "#obj3588";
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
					window.obj3594_onTap_runningActionsCount = window.obj3594_onTap_runningActionsCount - 1;

if (window.obj3594_onTap_runningActionsCount < 0) {
	window.obj3594_onTap_runningActionsCount = 0;
} else if (window.obj3594_onTap_runningActionsCount == 0) {
	obj3594_onTap_actionGroup2();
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
				window.obj3594_onTap_runningActionsCount = window.obj3594_onTap_runningActionsCount - 1;

if (window.obj3594_onTap_runningActionsCount < 0) {
	window.obj3594_onTap_runningActionsCount = 0;
} else if (window.obj3594_onTap_runningActionsCount == 0) {
	obj3594_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3594_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3594_onTap_activeActionGroupIndex = -1;
		$("#obj3594").trigger("obj3594_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3594) {
				console.warn("de-queueing event obj3594." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3594").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3594_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj2550 
hide_3598();
function hide_3598() {
	var selector = "#obj2550";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3594_onTap_runningActionsCount = obj3594_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3594_onTap_runningActionsCount = window.obj3594_onTap_runningActionsCount - 1;

if (window.obj3594_onTap_runningActionsCount < 0) {
	window.obj3594_onTap_runningActionsCount = 0;
} else if (window.obj3594_onTap_runningActionsCount == 0) {
	obj3594_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3598(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3594_onTap_runningActionsCount = window.obj3594_onTap_runningActionsCount - 1;

if (window.obj3594_onTap_runningActionsCount < 0) {
	window.obj3594_onTap_runningActionsCount = 0;
} else if (window.obj3594_onTap_runningActionsCount == 0) {
	obj3594_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3594_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3594_onTap_activeActionGroupIndex = -1;
		$("#obj3594").trigger("obj3594_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3594) {
				console.warn("de-queueing event obj3594." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3594").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3594_onTap_activeActionGroupIndex = 3;
	


//	action: show 
//	selector: #obj3672
(function(){
	window.obj3594_onTap_runningActionsCount = obj3594_onTap_runningActionsCount + 1;


	var selector = "#obj3672";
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
					window.obj3594_onTap_runningActionsCount = window.obj3594_onTap_runningActionsCount - 1;

if (window.obj3594_onTap_runningActionsCount < 0) {
	window.obj3594_onTap_runningActionsCount = 0;
} else if (window.obj3594_onTap_runningActionsCount == 0) {
	obj3594_onTap_actionGroup4();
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
				window.obj3594_onTap_runningActionsCount = window.obj3594_onTap_runningActionsCount - 1;

if (window.obj3594_onTap_runningActionsCount < 0) {
	window.obj3594_onTap_runningActionsCount = 0;
} else if (window.obj3594_onTap_runningActionsCount == 0) {
	obj3594_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3594_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3594_onTap_activeActionGroupIndex = -1;
		$("#obj3594").trigger("obj3594_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3594) {
				console.warn("de-queueing event obj3594." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3594").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3594_onTap_activeActionGroupIndex = 4;
	














































};
obj3606_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3606_onTap_activeActionGroupIndex = -1;
		$("#obj3606").trigger("obj3606_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3606) {
				console.warn("de-queueing event obj3606." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3606").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3606_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj3699
(function(){
	window.obj3606_onTap_runningActionsCount = obj3606_onTap_runningActionsCount + 1;


	var selector = "#obj3699";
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
					window.obj3606_onTap_runningActionsCount = window.obj3606_onTap_runningActionsCount - 1;

if (window.obj3606_onTap_runningActionsCount < 0) {
	window.obj3606_onTap_runningActionsCount = 0;
} else if (window.obj3606_onTap_runningActionsCount == 0) {
	obj3606_onTap_actionGroup1();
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
				window.obj3606_onTap_runningActionsCount = window.obj3606_onTap_runningActionsCount - 1;

if (window.obj3606_onTap_runningActionsCount < 0) {
	window.obj3606_onTap_runningActionsCount = 0;
} else if (window.obj3606_onTap_runningActionsCount == 0) {
	obj3606_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3606_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3606_onTap_activeActionGroupIndex = -1;
		$("#obj3606").trigger("obj3606_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3606) {
				console.warn("de-queueing event obj3606." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3606").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3606_onTap_activeActionGroupIndex = 1;
	







//	action: playMovie
//	target: obj3699 
playMovie_3609();
function playMovie_3609() {
	window.obj3606_onTap_runningActionsCount = obj3606_onTap_runningActionsCount + 1;

	var myVideo = $("#obj3699")[0];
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
		    window.obj3606_onTap_runningActionsCount = window.obj3606_onTap_runningActionsCount - 1;

if (window.obj3606_onTap_runningActionsCount < 0) {
	window.obj3606_onTap_runningActionsCount = 0;
} else if (window.obj3606_onTap_runningActionsCount == 0) {
	obj3606_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj3606_onTap_runningActionsCount = window.obj3606_onTap_runningActionsCount - 1;

if (window.obj3606_onTap_runningActionsCount < 0) {
	window.obj3606_onTap_runningActionsCount = 0;
} else if (window.obj3606_onTap_runningActionsCount == 0) {
	obj3606_onTap_actionGroup2();
}
	}
}






































};
obj3606_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3606_onTap_activeActionGroupIndex = -1;
		$("#obj3606").trigger("obj3606_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3606) {
				console.warn("de-queueing event obj3606." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3606").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3606_onTap_activeActionGroupIndex = 2;
	


//	action: show 
//	selector: #obj3600
(function(){
	window.obj3606_onTap_runningActionsCount = obj3606_onTap_runningActionsCount + 1;


	var selector = "#obj3600";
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
					window.obj3606_onTap_runningActionsCount = window.obj3606_onTap_runningActionsCount - 1;

if (window.obj3606_onTap_runningActionsCount < 0) {
	window.obj3606_onTap_runningActionsCount = 0;
} else if (window.obj3606_onTap_runningActionsCount == 0) {
	obj3606_onTap_actionGroup3();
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
				window.obj3606_onTap_runningActionsCount = window.obj3606_onTap_runningActionsCount - 1;

if (window.obj3606_onTap_runningActionsCount < 0) {
	window.obj3606_onTap_runningActionsCount = 0;
} else if (window.obj3606_onTap_runningActionsCount == 0) {
	obj3606_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3606_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3606_onTap_activeActionGroupIndex = -1;
		$("#obj3606").trigger("obj3606_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3606) {
				console.warn("de-queueing event obj3606." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3606").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3606_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj3606 
hide_3611();
function hide_3611() {
	var selector = "#obj3606";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3606_onTap_runningActionsCount = obj3606_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3606_onTap_runningActionsCount = window.obj3606_onTap_runningActionsCount - 1;

if (window.obj3606_onTap_runningActionsCount < 0) {
	window.obj3606_onTap_runningActionsCount = 0;
} else if (window.obj3606_onTap_runningActionsCount == 0) {
	obj3606_onTap_actionGroup4();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3611(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3606_onTap_runningActionsCount = window.obj3606_onTap_runningActionsCount - 1;

if (window.obj3606_onTap_runningActionsCount < 0) {
	window.obj3606_onTap_runningActionsCount = 0;
} else if (window.obj3606_onTap_runningActionsCount == 0) {
	obj3606_onTap_actionGroup4();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3606_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3606_onTap_activeActionGroupIndex = -1;
		$("#obj3606").trigger("obj3606_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3606) {
				console.warn("de-queueing event obj3606." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3606").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3606_onTap_activeActionGroupIndex = 4;
	














































};
obj3600_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3600_onTap_activeActionGroupIndex = -1;
		$("#obj3600").trigger("obj3600_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3600) {
				console.warn("de-queueing event obj3600." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3600").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3600_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj3606
(function(){
	window.obj3600_onTap_runningActionsCount = obj3600_onTap_runningActionsCount + 1;


	var selector = "#obj3606";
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
					window.obj3600_onTap_runningActionsCount = window.obj3600_onTap_runningActionsCount - 1;

if (window.obj3600_onTap_runningActionsCount < 0) {
	window.obj3600_onTap_runningActionsCount = 0;
} else if (window.obj3600_onTap_runningActionsCount == 0) {
	obj3600_onTap_actionGroup1();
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
				window.obj3600_onTap_runningActionsCount = window.obj3600_onTap_runningActionsCount - 1;

if (window.obj3600_onTap_runningActionsCount < 0) {
	window.obj3600_onTap_runningActionsCount = 0;
} else if (window.obj3600_onTap_runningActionsCount == 0) {
	obj3600_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3600_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3600_onTap_activeActionGroupIndex = -1;
		$("#obj3600").trigger("obj3600_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3600) {
				console.warn("de-queueing event obj3600." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3600").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3600_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj3600 
hide_3603();
function hide_3603() {
	var selector = "#obj3600";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3600_onTap_runningActionsCount = obj3600_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3600_onTap_runningActionsCount = window.obj3600_onTap_runningActionsCount - 1;

if (window.obj3600_onTap_runningActionsCount < 0) {
	window.obj3600_onTap_runningActionsCount = 0;
} else if (window.obj3600_onTap_runningActionsCount == 0) {
	obj3600_onTap_actionGroup2();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3603(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3600_onTap_runningActionsCount = window.obj3600_onTap_runningActionsCount - 1;

if (window.obj3600_onTap_runningActionsCount < 0) {
	window.obj3600_onTap_runningActionsCount = 0;
} else if (window.obj3600_onTap_runningActionsCount == 0) {
	obj3600_onTap_actionGroup2();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3600_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3600_onTap_activeActionGroupIndex = -1;
		$("#obj3600").trigger("obj3600_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3600) {
				console.warn("de-queueing event obj3600." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3600").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3600_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj3699 
hide_3604();
function hide_3604() {
	var selector = "#obj3699";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3600_onTap_runningActionsCount = obj3600_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3600_onTap_runningActionsCount = window.obj3600_onTap_runningActionsCount - 1;

if (window.obj3600_onTap_runningActionsCount < 0) {
	window.obj3600_onTap_runningActionsCount = 0;
} else if (window.obj3600_onTap_runningActionsCount == 0) {
	obj3600_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3604(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3600_onTap_runningActionsCount = window.obj3600_onTap_runningActionsCount - 1;

if (window.obj3600_onTap_runningActionsCount < 0) {
	window.obj3600_onTap_runningActionsCount = 0;
} else if (window.obj3600_onTap_runningActionsCount == 0) {
	obj3600_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}







//	action: stopMovie 
//	target: obj3699 
stopMovie_3605();
function stopMovie_3605() {
	window.obj3600_onTap_runningActionsCount = obj3600_onTap_runningActionsCount + 1;

	var myVideo = $("#obj3699")[0];
	myVideo.pause();
	window.obj3600_onTap_runningActionsCount = window.obj3600_onTap_runningActionsCount - 1;

if (window.obj3600_onTap_runningActionsCount < 0) {
	window.obj3600_onTap_runningActionsCount = 0;
} else if (window.obj3600_onTap_runningActionsCount == 0) {
	obj3600_onTap_actionGroup3();
}
}




































};
obj3600_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3600_onTap_activeActionGroupIndex = -1;
		$("#obj3600").trigger("obj3600_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3600) {
				console.warn("de-queueing event obj3600." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3600").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3600_onTap_activeActionGroupIndex = 3;
	














































};
obj3588_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3588_onTap_activeActionGroupIndex = -1;
		$("#obj3588").trigger("obj3588_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3588) {
				console.warn("de-queueing event obj3588." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3588").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3588_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3588 
hide_3590();
function hide_3590() {
	var selector = "#obj3588";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3588_onTap_runningActionsCount = obj3588_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3588_onTap_runningActionsCount = window.obj3588_onTap_runningActionsCount - 1;

if (window.obj3588_onTap_runningActionsCount < 0) {
	window.obj3588_onTap_runningActionsCount = 0;
} else if (window.obj3588_onTap_runningActionsCount == 0) {
	obj3588_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3590(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3588_onTap_runningActionsCount = window.obj3588_onTap_runningActionsCount - 1;

if (window.obj3588_onTap_runningActionsCount < 0) {
	window.obj3588_onTap_runningActionsCount = 0;
} else if (window.obj3588_onTap_runningActionsCount == 0) {
	obj3588_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: hide
//	selector: obj#obj3672 
hide_3592();
function hide_3592() {
	var selector = "#obj3672";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3588_onTap_runningActionsCount = obj3588_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3588_onTap_runningActionsCount = window.obj3588_onTap_runningActionsCount - 1;

if (window.obj3588_onTap_runningActionsCount < 0) {
	window.obj3588_onTap_runningActionsCount = 0;
} else if (window.obj3588_onTap_runningActionsCount == 0) {
	obj3588_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3592(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3588_onTap_runningActionsCount = window.obj3588_onTap_runningActionsCount - 1;

if (window.obj3588_onTap_runningActionsCount < 0) {
	window.obj3588_onTap_runningActionsCount = 0;
} else if (window.obj3588_onTap_runningActionsCount == 0) {
	obj3588_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: show 
//	selector: #obj3594
(function(){
	window.obj3588_onTap_runningActionsCount = obj3588_onTap_runningActionsCount + 1;


	var selector = "#obj3594";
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
					window.obj3588_onTap_runningActionsCount = window.obj3588_onTap_runningActionsCount - 1;

if (window.obj3588_onTap_runningActionsCount < 0) {
	window.obj3588_onTap_runningActionsCount = 0;
} else if (window.obj3588_onTap_runningActionsCount == 0) {
	obj3588_onTap_actionGroup1();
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
				window.obj3588_onTap_runningActionsCount = window.obj3588_onTap_runningActionsCount - 1;

if (window.obj3588_onTap_runningActionsCount < 0) {
	window.obj3588_onTap_runningActionsCount = 0;
} else if (window.obj3588_onTap_runningActionsCount == 0) {
	obj3588_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3588_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3588_onTap_activeActionGroupIndex = -1;
		$("#obj3588").trigger("obj3588_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3588) {
				console.warn("de-queueing event obj3588." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3588").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3588_onTap_activeActionGroupIndex = 1;
	


//	action: show 
//	selector: #obj2550
(function(){
	window.obj3588_onTap_runningActionsCount = obj3588_onTap_runningActionsCount + 1;


	var selector = "#obj2550";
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
					window.obj3588_onTap_runningActionsCount = window.obj3588_onTap_runningActionsCount - 1;

if (window.obj3588_onTap_runningActionsCount < 0) {
	window.obj3588_onTap_runningActionsCount = 0;
} else if (window.obj3588_onTap_runningActionsCount == 0) {
	obj3588_onTap_actionGroup2();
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
				window.obj3588_onTap_runningActionsCount = window.obj3588_onTap_runningActionsCount - 1;

if (window.obj3588_onTap_runningActionsCount < 0) {
	window.obj3588_onTap_runningActionsCount = 0;
} else if (window.obj3588_onTap_runningActionsCount == 0) {
	obj3588_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3588_onTap_actionGroup2 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3588_onTap_activeActionGroupIndex = -1;
		$("#obj3588").trigger("obj3588_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3588) {
				console.warn("de-queueing event obj3588." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3588").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3588_onTap_activeActionGroupIndex = 2;
	














































};
obj3619_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3619_onTap_activeActionGroupIndex = -1;
		$("#obj3619").trigger("obj3619_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3619) {
				console.warn("de-queueing event obj3619." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3619").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3619_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3621();
function goToPage_3621() {
	window.obj3619_onTap_runningActionsCount = obj3619_onTap_runningActionsCount + 1;

	$("#anchor116")[0].click();
	window.obj3619_onTap_runningActionsCount = window.obj3619_onTap_runningActionsCount - 1;

if (window.obj3619_onTap_runningActionsCount < 0) {
	window.obj3619_onTap_runningActionsCount = 0;
} else if (window.obj3619_onTap_runningActionsCount == 0) {
	obj3619_onTap_actionGroup1();
}
}













































};
obj3619_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3619_onTap_activeActionGroupIndex = -1;
		$("#obj3619").trigger("obj3619_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3619) {
				console.warn("de-queueing event obj3619." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3619").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3619_onTap_activeActionGroupIndex = 1;
	














































};
obj3615_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3615_onTap_activeActionGroupIndex = -1;
		$("#obj3615").trigger("obj3615_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3615) {
				console.warn("de-queueing event obj3615." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3615").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3615_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3618();
function goToPage_3618() {
	window.obj3615_onTap_runningActionsCount = obj3615_onTap_runningActionsCount + 1;

	$("#anchor117")[0].click();
	window.obj3615_onTap_runningActionsCount = window.obj3615_onTap_runningActionsCount - 1;

if (window.obj3615_onTap_runningActionsCount < 0) {
	window.obj3615_onTap_runningActionsCount = 0;
} else if (window.obj3615_onTap_runningActionsCount == 0) {
	obj3615_onTap_actionGroup1();
}
}













































};
obj3615_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3615_onTap_activeActionGroupIndex = -1;
		$("#obj3615").trigger("obj3615_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3615) {
				console.warn("de-queueing event obj3615." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3615").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3615_onTap_activeActionGroupIndex = 1;
	














































};
obj3585_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3585_onTap_activeActionGroupIndex = -1;
		$("#obj3585").trigger("obj3585_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3585) {
				console.warn("de-queueing event obj3585." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3585").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3585_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3587();
function goToPage_3587() {
	window.obj3585_onTap_runningActionsCount = obj3585_onTap_runningActionsCount + 1;

	$("#anchor118")[0].click();
	window.obj3585_onTap_runningActionsCount = window.obj3585_onTap_runningActionsCount - 1;

if (window.obj3585_onTap_runningActionsCount < 0) {
	window.obj3585_onTap_runningActionsCount = 0;
} else if (window.obj3585_onTap_runningActionsCount == 0) {
	obj3585_onTap_actionGroup1();
}
}













































};
obj3585_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3585_onTap_activeActionGroupIndex = -1;
		$("#obj3585").trigger("obj3585_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3585) {
				console.warn("de-queueing event obj3585." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3585").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3585_onTap_activeActionGroupIndex = 1;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		



































































































































































































/*
 *
 *   obj3581: Event Touch Down
 *
 */

$("#obj3581").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3581_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3581_onTap is still running");
	return;
}
var obj3581_onTap_runningActionsCount = 0;
var obj3581_onTap_loopCount = 0;
obj3581_onTap_actionGroup0();
});


















/*
 *
 *   obj3594: Event Touch Down
 *
 */

$("#obj3594").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3594_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3594_onTap is still running");
	return;
}
var obj3594_onTap_runningActionsCount = 0;
var obj3594_onTap_loopCount = 0;
obj3594_onTap_actionGroup0();
});





































/*
 *
 *   obj3606: Event Touch Down
 *
 */

$("#obj3606").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3606_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3606_onTap is still running");
	return;
}
var obj3606_onTap_runningActionsCount = 0;
var obj3606_onTap_loopCount = 0;
obj3606_onTap_actionGroup0();
});


















/*
 *
 *   obj3600: Event Touch Down
 *
 */

$("#obj3600").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3600_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3600_onTap is still running");
	return;
}
var obj3600_onTap_runningActionsCount = 0;
var obj3600_onTap_loopCount = 0;
obj3600_onTap_actionGroup0();
});


















/*
 *
 *   obj3588: Event Touch Down
 *
 */

$("#obj3588").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3588_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3588_onTap is still running");
	return;
}
var obj3588_onTap_runningActionsCount = 0;
var obj3588_onTap_loopCount = 0;
obj3588_onTap_actionGroup0();
});


















/*
 *
 *   obj3619: Event Touch Down
 *
 */

$("#obj3619").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3619_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3619_onTap is still running");
	return;
}
var obj3619_onTap_runningActionsCount = 0;
var obj3619_onTap_loopCount = 0;
obj3619_onTap_actionGroup0();
});


















/*
 *
 *   obj3615: Event Touch Down
 *
 */

$("#obj3615").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3615_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3615_onTap is still running");
	return;
}
var obj3615_onTap_runningActionsCount = 0;
var obj3615_onTap_loopCount = 0;
obj3615_onTap_actionGroup0();
});


















/*
 *
 *   obj3585: Event Touch Down
 *
 */

$("#obj3585").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3585_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3585_onTap is still running");
	return;
}
var obj3585_onTap_runningActionsCount = 0;
var obj3585_onTap_loopCount = 0;
obj3585_onTap_actionGroup0();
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
	
$("#obj3011").trigger('SCEventShow');
$("#obj2536").trigger('SCEventShow');
$("#obj2538").trigger('SCEventShow');
$("#obj2550").trigger('SCEventShow');
$("#obj2552").trigger('SCEventShow');
$("#obj2540").trigger('SCEventShow');
$("#obj2542").trigger('SCEventShow');
$("#obj3622").trigger('SCEventShow');
$("#obj3581").trigger('SCEventShow');
$("#obj3594").trigger('SCEventShow');
$("#obj3612").trigger('SCEventShow');
$("#obj3606").trigger('SCEventShow');
$("#obj3619").trigger('SCEventShow');
$("#obj3615").trigger('SCEventShow');
$("#obj3585").trigger('SCEventShow');
	

});