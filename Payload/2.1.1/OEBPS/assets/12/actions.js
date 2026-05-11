pubcoder.projectID = pubcoder.projectID || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.id = pubcoder.project.id || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.title = pubcoder.project.title || "Momo and the Leopards";
pubcoder.page.id = pubcoder.page.id || 2360;
pubcoder.page.title = pubcoder.page.title || "Page 11";
pubcoder.page.number = pubcoder.page.number || 12;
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
var obj3452_onTap_activeActionGroupIndex = -1;
var obj3452_onTap_runningActionsCount = 0;
var obj3452_onTap_loopCount = 0;
var obj3465_onTap_activeActionGroupIndex = -1;
var obj3465_onTap_runningActionsCount = 0;
var obj3465_onTap_loopCount = 0;
var obj3477_onTap_activeActionGroupIndex = -1;
var obj3477_onTap_runningActionsCount = 0;
var obj3477_onTap_loopCount = 0;
var obj3471_onTap_activeActionGroupIndex = -1;
var obj3471_onTap_runningActionsCount = 0;
var obj3471_onTap_loopCount = 0;
var obj3459_onTap_activeActionGroupIndex = -1;
var obj3459_onTap_runningActionsCount = 0;
var obj3459_onTap_loopCount = 0;
var obj3490_onTap_activeActionGroupIndex = -1;
var obj3490_onTap_runningActionsCount = 0;
var obj3490_onTap_loopCount = 0;
var obj3486_onTap_activeActionGroupIndex = -1;
var obj3486_onTap_runningActionsCount = 0;
var obj3486_onTap_loopCount = 0;
var obj3456_onTap_activeActionGroupIndex = -1;
var obj3456_onTap_runningActionsCount = 0;
var obj3456_onTap_loopCount = 0;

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
		
obj3452_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3452_onTap_activeActionGroupIndex = -1;
		$("#obj3452").trigger("obj3452_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3452) {
				console.warn("de-queueing event obj3452." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3452").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3452_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3455();
function goToPage_3455() {
	window.obj3452_onTap_runningActionsCount = obj3452_onTap_runningActionsCount + 1;

	$("#anchor94")[0].click();
	window.obj3452_onTap_runningActionsCount = window.obj3452_onTap_runningActionsCount - 1;

if (window.obj3452_onTap_runningActionsCount < 0) {
	window.obj3452_onTap_runningActionsCount = 0;
} else if (window.obj3452_onTap_runningActionsCount == 0) {
	obj3452_onTap_actionGroup1();
}
}













































};
obj3452_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3452_onTap_activeActionGroupIndex = -1;
		$("#obj3452").trigger("obj3452_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3452) {
				console.warn("de-queueing event obj3452." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3452").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3452_onTap_activeActionGroupIndex = 1;
	














































};
obj3465_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3465_onTap_activeActionGroupIndex = -1;
		$("#obj3465").trigger("obj3465_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3465) {
				console.warn("de-queueing event obj3465." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3465").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3465_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3465 
hide_3467();
function hide_3467() {
	var selector = "#obj3465";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3465_onTap_runningActionsCount = obj3465_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3465_onTap_runningActionsCount = window.obj3465_onTap_runningActionsCount - 1;

if (window.obj3465_onTap_runningActionsCount < 0) {
	window.obj3465_onTap_runningActionsCount = 0;
} else if (window.obj3465_onTap_runningActionsCount == 0) {
	obj3465_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3467(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3465_onTap_runningActionsCount = window.obj3465_onTap_runningActionsCount - 1;

if (window.obj3465_onTap_runningActionsCount < 0) {
	window.obj3465_onTap_runningActionsCount = 0;
} else if (window.obj3465_onTap_runningActionsCount == 0) {
	obj3465_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3465_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3465_onTap_activeActionGroupIndex = -1;
		$("#obj3465").trigger("obj3465_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3465) {
				console.warn("de-queueing event obj3465." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3465").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3465_onTap_activeActionGroupIndex = 1;
	


//	action: show 
//	selector: #obj3459
(function(){
	window.obj3465_onTap_runningActionsCount = obj3465_onTap_runningActionsCount + 1;


	var selector = "#obj3459";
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
					window.obj3465_onTap_runningActionsCount = window.obj3465_onTap_runningActionsCount - 1;

if (window.obj3465_onTap_runningActionsCount < 0) {
	window.obj3465_onTap_runningActionsCount = 0;
} else if (window.obj3465_onTap_runningActionsCount == 0) {
	obj3465_onTap_actionGroup2();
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
				window.obj3465_onTap_runningActionsCount = window.obj3465_onTap_runningActionsCount - 1;

if (window.obj3465_onTap_runningActionsCount < 0) {
	window.obj3465_onTap_runningActionsCount = 0;
} else if (window.obj3465_onTap_runningActionsCount == 0) {
	obj3465_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3465_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3465_onTap_activeActionGroupIndex = -1;
		$("#obj3465").trigger("obj3465_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3465) {
				console.warn("de-queueing event obj3465." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3465").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3465_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj3664 
hide_3469();
function hide_3469() {
	var selector = "#obj3664";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3465_onTap_runningActionsCount = obj3465_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3465_onTap_runningActionsCount = window.obj3465_onTap_runningActionsCount - 1;

if (window.obj3465_onTap_runningActionsCount < 0) {
	window.obj3465_onTap_runningActionsCount = 0;
} else if (window.obj3465_onTap_runningActionsCount == 0) {
	obj3465_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3469(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3465_onTap_runningActionsCount = window.obj3465_onTap_runningActionsCount - 1;

if (window.obj3465_onTap_runningActionsCount < 0) {
	window.obj3465_onTap_runningActionsCount = 0;
} else if (window.obj3465_onTap_runningActionsCount == 0) {
	obj3465_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3465_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3465_onTap_activeActionGroupIndex = -1;
		$("#obj3465").trigger("obj3465_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3465) {
				console.warn("de-queueing event obj3465." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3465").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3465_onTap_activeActionGroupIndex = 3;
	


//	action: show 
//	selector: #obj3666
(function(){
	window.obj3465_onTap_runningActionsCount = obj3465_onTap_runningActionsCount + 1;


	var selector = "#obj3666";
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
					window.obj3465_onTap_runningActionsCount = window.obj3465_onTap_runningActionsCount - 1;

if (window.obj3465_onTap_runningActionsCount < 0) {
	window.obj3465_onTap_runningActionsCount = 0;
} else if (window.obj3465_onTap_runningActionsCount == 0) {
	obj3465_onTap_actionGroup4();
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
				window.obj3465_onTap_runningActionsCount = window.obj3465_onTap_runningActionsCount - 1;

if (window.obj3465_onTap_runningActionsCount < 0) {
	window.obj3465_onTap_runningActionsCount = 0;
} else if (window.obj3465_onTap_runningActionsCount == 0) {
	obj3465_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3465_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3465_onTap_activeActionGroupIndex = -1;
		$("#obj3465").trigger("obj3465_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3465) {
				console.warn("de-queueing event obj3465." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3465").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3465_onTap_activeActionGroupIndex = 4;
	














































};
obj3477_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3477_onTap_activeActionGroupIndex = -1;
		$("#obj3477").trigger("obj3477_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3477) {
				console.warn("de-queueing event obj3477." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3477").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3477_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj3690
(function(){
	window.obj3477_onTap_runningActionsCount = obj3477_onTap_runningActionsCount + 1;


	var selector = "#obj3690";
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
					window.obj3477_onTap_runningActionsCount = window.obj3477_onTap_runningActionsCount - 1;

if (window.obj3477_onTap_runningActionsCount < 0) {
	window.obj3477_onTap_runningActionsCount = 0;
} else if (window.obj3477_onTap_runningActionsCount == 0) {
	obj3477_onTap_actionGroup1();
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
				window.obj3477_onTap_runningActionsCount = window.obj3477_onTap_runningActionsCount - 1;

if (window.obj3477_onTap_runningActionsCount < 0) {
	window.obj3477_onTap_runningActionsCount = 0;
} else if (window.obj3477_onTap_runningActionsCount == 0) {
	obj3477_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3477_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3477_onTap_activeActionGroupIndex = -1;
		$("#obj3477").trigger("obj3477_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3477) {
				console.warn("de-queueing event obj3477." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3477").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3477_onTap_activeActionGroupIndex = 1;
	







//	action: playMovie
//	target: obj3690 
playMovie_3480();
function playMovie_3480() {
	window.obj3477_onTap_runningActionsCount = obj3477_onTap_runningActionsCount + 1;

	var myVideo = $("#obj3690")[0];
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
		    window.obj3477_onTap_runningActionsCount = window.obj3477_onTap_runningActionsCount - 1;

if (window.obj3477_onTap_runningActionsCount < 0) {
	window.obj3477_onTap_runningActionsCount = 0;
} else if (window.obj3477_onTap_runningActionsCount == 0) {
	obj3477_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj3477_onTap_runningActionsCount = window.obj3477_onTap_runningActionsCount - 1;

if (window.obj3477_onTap_runningActionsCount < 0) {
	window.obj3477_onTap_runningActionsCount = 0;
} else if (window.obj3477_onTap_runningActionsCount == 0) {
	obj3477_onTap_actionGroup2();
}
	}
}






































};
obj3477_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3477_onTap_activeActionGroupIndex = -1;
		$("#obj3477").trigger("obj3477_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3477) {
				console.warn("de-queueing event obj3477." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3477").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3477_onTap_activeActionGroupIndex = 2;
	


//	action: show 
//	selector: #obj3471
(function(){
	window.obj3477_onTap_runningActionsCount = obj3477_onTap_runningActionsCount + 1;


	var selector = "#obj3471";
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
					window.obj3477_onTap_runningActionsCount = window.obj3477_onTap_runningActionsCount - 1;

if (window.obj3477_onTap_runningActionsCount < 0) {
	window.obj3477_onTap_runningActionsCount = 0;
} else if (window.obj3477_onTap_runningActionsCount == 0) {
	obj3477_onTap_actionGroup3();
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
				window.obj3477_onTap_runningActionsCount = window.obj3477_onTap_runningActionsCount - 1;

if (window.obj3477_onTap_runningActionsCount < 0) {
	window.obj3477_onTap_runningActionsCount = 0;
} else if (window.obj3477_onTap_runningActionsCount == 0) {
	obj3477_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3477_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3477_onTap_activeActionGroupIndex = -1;
		$("#obj3477").trigger("obj3477_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3477) {
				console.warn("de-queueing event obj3477." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3477").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3477_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj3477 
hide_3482();
function hide_3482() {
	var selector = "#obj3477";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3477_onTap_runningActionsCount = obj3477_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3477_onTap_runningActionsCount = window.obj3477_onTap_runningActionsCount - 1;

if (window.obj3477_onTap_runningActionsCount < 0) {
	window.obj3477_onTap_runningActionsCount = 0;
} else if (window.obj3477_onTap_runningActionsCount == 0) {
	obj3477_onTap_actionGroup4();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3482(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3477_onTap_runningActionsCount = window.obj3477_onTap_runningActionsCount - 1;

if (window.obj3477_onTap_runningActionsCount < 0) {
	window.obj3477_onTap_runningActionsCount = 0;
} else if (window.obj3477_onTap_runningActionsCount == 0) {
	obj3477_onTap_actionGroup4();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3477_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3477_onTap_activeActionGroupIndex = -1;
		$("#obj3477").trigger("obj3477_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3477) {
				console.warn("de-queueing event obj3477." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3477").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3477_onTap_activeActionGroupIndex = 4;
	














































};
obj3471_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3471_onTap_activeActionGroupIndex = -1;
		$("#obj3471").trigger("obj3471_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3471) {
				console.warn("de-queueing event obj3471." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3471").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3471_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj3477
(function(){
	window.obj3471_onTap_runningActionsCount = obj3471_onTap_runningActionsCount + 1;


	var selector = "#obj3477";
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
					window.obj3471_onTap_runningActionsCount = window.obj3471_onTap_runningActionsCount - 1;

if (window.obj3471_onTap_runningActionsCount < 0) {
	window.obj3471_onTap_runningActionsCount = 0;
} else if (window.obj3471_onTap_runningActionsCount == 0) {
	obj3471_onTap_actionGroup1();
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
				window.obj3471_onTap_runningActionsCount = window.obj3471_onTap_runningActionsCount - 1;

if (window.obj3471_onTap_runningActionsCount < 0) {
	window.obj3471_onTap_runningActionsCount = 0;
} else if (window.obj3471_onTap_runningActionsCount == 0) {
	obj3471_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3471_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3471_onTap_activeActionGroupIndex = -1;
		$("#obj3471").trigger("obj3471_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3471) {
				console.warn("de-queueing event obj3471." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3471").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3471_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj3471 
hide_3474();
function hide_3474() {
	var selector = "#obj3471";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3471_onTap_runningActionsCount = obj3471_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3471_onTap_runningActionsCount = window.obj3471_onTap_runningActionsCount - 1;

if (window.obj3471_onTap_runningActionsCount < 0) {
	window.obj3471_onTap_runningActionsCount = 0;
} else if (window.obj3471_onTap_runningActionsCount == 0) {
	obj3471_onTap_actionGroup2();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3474(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3471_onTap_runningActionsCount = window.obj3471_onTap_runningActionsCount - 1;

if (window.obj3471_onTap_runningActionsCount < 0) {
	window.obj3471_onTap_runningActionsCount = 0;
} else if (window.obj3471_onTap_runningActionsCount == 0) {
	obj3471_onTap_actionGroup2();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3471_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3471_onTap_activeActionGroupIndex = -1;
		$("#obj3471").trigger("obj3471_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3471) {
				console.warn("de-queueing event obj3471." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3471").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3471_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj3690 
hide_3475();
function hide_3475() {
	var selector = "#obj3690";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3471_onTap_runningActionsCount = obj3471_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3471_onTap_runningActionsCount = window.obj3471_onTap_runningActionsCount - 1;

if (window.obj3471_onTap_runningActionsCount < 0) {
	window.obj3471_onTap_runningActionsCount = 0;
} else if (window.obj3471_onTap_runningActionsCount == 0) {
	obj3471_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3475(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3471_onTap_runningActionsCount = window.obj3471_onTap_runningActionsCount - 1;

if (window.obj3471_onTap_runningActionsCount < 0) {
	window.obj3471_onTap_runningActionsCount = 0;
} else if (window.obj3471_onTap_runningActionsCount == 0) {
	obj3471_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}







//	action: stopMovie 
//	target: obj3690 
stopMovie_3476();
function stopMovie_3476() {
	window.obj3471_onTap_runningActionsCount = obj3471_onTap_runningActionsCount + 1;

	var myVideo = $("#obj3690")[0];
	myVideo.pause();
	window.obj3471_onTap_runningActionsCount = window.obj3471_onTap_runningActionsCount - 1;

if (window.obj3471_onTap_runningActionsCount < 0) {
	window.obj3471_onTap_runningActionsCount = 0;
} else if (window.obj3471_onTap_runningActionsCount == 0) {
	obj3471_onTap_actionGroup3();
}
}




































};
obj3471_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3471_onTap_activeActionGroupIndex = -1;
		$("#obj3471").trigger("obj3471_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3471) {
				console.warn("de-queueing event obj3471." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3471").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3471_onTap_activeActionGroupIndex = 3;
	














































};
obj3459_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3459_onTap_activeActionGroupIndex = -1;
		$("#obj3459").trigger("obj3459_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3459) {
				console.warn("de-queueing event obj3459." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3459").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3459_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3459 
hide_3461();
function hide_3461() {
	var selector = "#obj3459";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3459_onTap_runningActionsCount = obj3459_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3459_onTap_runningActionsCount = window.obj3459_onTap_runningActionsCount - 1;

if (window.obj3459_onTap_runningActionsCount < 0) {
	window.obj3459_onTap_runningActionsCount = 0;
} else if (window.obj3459_onTap_runningActionsCount == 0) {
	obj3459_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3461(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3459_onTap_runningActionsCount = window.obj3459_onTap_runningActionsCount - 1;

if (window.obj3459_onTap_runningActionsCount < 0) {
	window.obj3459_onTap_runningActionsCount = 0;
} else if (window.obj3459_onTap_runningActionsCount == 0) {
	obj3459_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: hide
//	selector: obj#obj3666 
hide_3463();
function hide_3463() {
	var selector = "#obj3666";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3459_onTap_runningActionsCount = obj3459_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3459_onTap_runningActionsCount = window.obj3459_onTap_runningActionsCount - 1;

if (window.obj3459_onTap_runningActionsCount < 0) {
	window.obj3459_onTap_runningActionsCount = 0;
} else if (window.obj3459_onTap_runningActionsCount == 0) {
	obj3459_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3463(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3459_onTap_runningActionsCount = window.obj3459_onTap_runningActionsCount - 1;

if (window.obj3459_onTap_runningActionsCount < 0) {
	window.obj3459_onTap_runningActionsCount = 0;
} else if (window.obj3459_onTap_runningActionsCount == 0) {
	obj3459_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: show 
//	selector: #obj3465
(function(){
	window.obj3459_onTap_runningActionsCount = obj3459_onTap_runningActionsCount + 1;


	var selector = "#obj3465";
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
					window.obj3459_onTap_runningActionsCount = window.obj3459_onTap_runningActionsCount - 1;

if (window.obj3459_onTap_runningActionsCount < 0) {
	window.obj3459_onTap_runningActionsCount = 0;
} else if (window.obj3459_onTap_runningActionsCount == 0) {
	obj3459_onTap_actionGroup1();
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
				window.obj3459_onTap_runningActionsCount = window.obj3459_onTap_runningActionsCount - 1;

if (window.obj3459_onTap_runningActionsCount < 0) {
	window.obj3459_onTap_runningActionsCount = 0;
} else if (window.obj3459_onTap_runningActionsCount == 0) {
	obj3459_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3459_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3459_onTap_activeActionGroupIndex = -1;
		$("#obj3459").trigger("obj3459_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3459) {
				console.warn("de-queueing event obj3459." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3459").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3459_onTap_activeActionGroupIndex = 1;
	


//	action: show 
//	selector: #obj3664
(function(){
	window.obj3459_onTap_runningActionsCount = obj3459_onTap_runningActionsCount + 1;


	var selector = "#obj3664";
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
					window.obj3459_onTap_runningActionsCount = window.obj3459_onTap_runningActionsCount - 1;

if (window.obj3459_onTap_runningActionsCount < 0) {
	window.obj3459_onTap_runningActionsCount = 0;
} else if (window.obj3459_onTap_runningActionsCount == 0) {
	obj3459_onTap_actionGroup2();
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
				window.obj3459_onTap_runningActionsCount = window.obj3459_onTap_runningActionsCount - 1;

if (window.obj3459_onTap_runningActionsCount < 0) {
	window.obj3459_onTap_runningActionsCount = 0;
} else if (window.obj3459_onTap_runningActionsCount == 0) {
	obj3459_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3459_onTap_actionGroup2 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3459_onTap_activeActionGroupIndex = -1;
		$("#obj3459").trigger("obj3459_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3459) {
				console.warn("de-queueing event obj3459." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3459").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3459_onTap_activeActionGroupIndex = 2;
	














































};
obj3490_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3490_onTap_activeActionGroupIndex = -1;
		$("#obj3490").trigger("obj3490_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3490) {
				console.warn("de-queueing event obj3490." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3490").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3490_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3492();
function goToPage_3492() {
	window.obj3490_onTap_runningActionsCount = obj3490_onTap_runningActionsCount + 1;

	$("#anchor95")[0].click();
	window.obj3490_onTap_runningActionsCount = window.obj3490_onTap_runningActionsCount - 1;

if (window.obj3490_onTap_runningActionsCount < 0) {
	window.obj3490_onTap_runningActionsCount = 0;
} else if (window.obj3490_onTap_runningActionsCount == 0) {
	obj3490_onTap_actionGroup1();
}
}













































};
obj3490_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3490_onTap_activeActionGroupIndex = -1;
		$("#obj3490").trigger("obj3490_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3490) {
				console.warn("de-queueing event obj3490." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3490").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3490_onTap_activeActionGroupIndex = 1;
	














































};
obj3486_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3486_onTap_activeActionGroupIndex = -1;
		$("#obj3486").trigger("obj3486_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3486) {
				console.warn("de-queueing event obj3486." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3486").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3486_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3489();
function goToPage_3489() {
	window.obj3486_onTap_runningActionsCount = obj3486_onTap_runningActionsCount + 1;

	$("#anchor96")[0].click();
	window.obj3486_onTap_runningActionsCount = window.obj3486_onTap_runningActionsCount - 1;

if (window.obj3486_onTap_runningActionsCount < 0) {
	window.obj3486_onTap_runningActionsCount = 0;
} else if (window.obj3486_onTap_runningActionsCount == 0) {
	obj3486_onTap_actionGroup1();
}
}













































};
obj3486_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3486_onTap_activeActionGroupIndex = -1;
		$("#obj3486").trigger("obj3486_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3486) {
				console.warn("de-queueing event obj3486." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3486").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3486_onTap_activeActionGroupIndex = 1;
	














































};
obj3456_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3456_onTap_activeActionGroupIndex = -1;
		$("#obj3456").trigger("obj3456_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3456) {
				console.warn("de-queueing event obj3456." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3456").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3456_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3458();
function goToPage_3458() {
	window.obj3456_onTap_runningActionsCount = obj3456_onTap_runningActionsCount + 1;

	$("#anchor97")[0].click();
	window.obj3456_onTap_runningActionsCount = window.obj3456_onTap_runningActionsCount - 1;

if (window.obj3456_onTap_runningActionsCount < 0) {
	window.obj3456_onTap_runningActionsCount = 0;
} else if (window.obj3456_onTap_runningActionsCount == 0) {
	obj3456_onTap_actionGroup1();
}
}













































};
obj3456_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3456_onTap_activeActionGroupIndex = -1;
		$("#obj3456").trigger("obj3456_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3456) {
				console.warn("de-queueing event obj3456." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3456").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3456_onTap_activeActionGroupIndex = 1;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		
















































































































































































/*
 *
 *   obj3452: Event Touch Down
 *
 */

$("#obj3452").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3452_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3452_onTap is still running");
	return;
}
var obj3452_onTap_runningActionsCount = 0;
var obj3452_onTap_loopCount = 0;
obj3452_onTap_actionGroup0();
});


















/*
 *
 *   obj3465: Event Touch Down
 *
 */

$("#obj3465").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3465_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3465_onTap is still running");
	return;
}
var obj3465_onTap_runningActionsCount = 0;
var obj3465_onTap_loopCount = 0;
obj3465_onTap_actionGroup0();
});





































/*
 *
 *   obj3477: Event Touch Down
 *
 */

$("#obj3477").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3477_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3477_onTap is still running");
	return;
}
var obj3477_onTap_runningActionsCount = 0;
var obj3477_onTap_loopCount = 0;
obj3477_onTap_actionGroup0();
});


















/*
 *
 *   obj3471: Event Touch Down
 *
 */

$("#obj3471").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3471_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3471_onTap is still running");
	return;
}
var obj3471_onTap_runningActionsCount = 0;
var obj3471_onTap_loopCount = 0;
obj3471_onTap_actionGroup0();
});


















/*
 *
 *   obj3459: Event Touch Down
 *
 */

$("#obj3459").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3459_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3459_onTap is still running");
	return;
}
var obj3459_onTap_runningActionsCount = 0;
var obj3459_onTap_loopCount = 0;
obj3459_onTap_actionGroup0();
});


















/*
 *
 *   obj3490: Event Touch Down
 *
 */

$("#obj3490").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3490_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3490_onTap is still running");
	return;
}
var obj3490_onTap_runningActionsCount = 0;
var obj3490_onTap_loopCount = 0;
obj3490_onTap_actionGroup0();
});


















/*
 *
 *   obj3486: Event Touch Down
 *
 */

$("#obj3486").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3486_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3486_onTap is still running");
	return;
}
var obj3486_onTap_runningActionsCount = 0;
var obj3486_onTap_loopCount = 0;
obj3486_onTap_actionGroup0();
});


















/*
 *
 *   obj3456: Event Touch Down
 *
 */

$("#obj3456").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3456_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3456_onTap is still running");
	return;
}
var obj3456_onTap_runningActionsCount = 0;
var obj3456_onTap_loopCount = 0;
obj3456_onTap_actionGroup0();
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
	
$("#obj3002").trigger('SCEventShow');
$("#obj2395").trigger('SCEventShow');
$("#obj2397").trigger('SCEventShow');
$("#obj3664").trigger('SCEventShow');
$("#obj2399").trigger('SCEventShow');
$("#obj2401").trigger('SCEventShow');
$("#obj3493").trigger('SCEventShow');
$("#obj3452").trigger('SCEventShow');
$("#obj3465").trigger('SCEventShow');
$("#obj3483").trigger('SCEventShow');
$("#obj3477").trigger('SCEventShow');
$("#obj3490").trigger('SCEventShow');
$("#obj3486").trigger('SCEventShow');
$("#obj3456").trigger('SCEventShow');
	

});