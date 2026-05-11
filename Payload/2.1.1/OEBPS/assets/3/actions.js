pubcoder.projectID = pubcoder.projectID || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.id = pubcoder.project.id || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.title = pubcoder.project.title || "Momo and the Leopards";
pubcoder.page.id = pubcoder.page.id || 1922;
pubcoder.page.title = pubcoder.page.title || "Page 2";
pubcoder.page.number = pubcoder.page.number || 3;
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
var obj3648_onTap_activeActionGroupIndex = -1;
var obj3648_onTap_runningActionsCount = 0;
var obj3648_onTap_loopCount = 0;
var obj3065_onTap_activeActionGroupIndex = -1;
var obj3065_onTap_runningActionsCount = 0;
var obj3065_onTap_loopCount = 0;
var obj3078_onTap_activeActionGroupIndex = -1;
var obj3078_onTap_runningActionsCount = 0;
var obj3078_onTap_loopCount = 0;
var obj3090_onTap_activeActionGroupIndex = -1;
var obj3090_onTap_runningActionsCount = 0;
var obj3090_onTap_loopCount = 0;
var obj3084_onTap_activeActionGroupIndex = -1;
var obj3084_onTap_runningActionsCount = 0;
var obj3084_onTap_loopCount = 0;
var obj3072_onTap_activeActionGroupIndex = -1;
var obj3072_onTap_runningActionsCount = 0;
var obj3072_onTap_loopCount = 0;
var obj3103_onTap_activeActionGroupIndex = -1;
var obj3103_onTap_runningActionsCount = 0;
var obj3103_onTap_loopCount = 0;
var obj3099_onTap_activeActionGroupIndex = -1;
var obj3099_onTap_runningActionsCount = 0;
var obj3099_onTap_loopCount = 0;
var obj3069_onTap_activeActionGroupIndex = -1;
var obj3069_onTap_runningActionsCount = 0;
var obj3069_onTap_loopCount = 0;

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
		
obj3648_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3648_onTap_activeActionGroupIndex = -1;
		$("#obj3648").trigger("obj3648_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3648) {
				console.warn("de-queueing event obj3648." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3648").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3648_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_4448();
function goToPage_4448() {
	window.obj3648_onTap_runningActionsCount = obj3648_onTap_runningActionsCount + 1;

	$("#anchor27")[0].click();
	window.obj3648_onTap_runningActionsCount = window.obj3648_onTap_runningActionsCount - 1;

if (window.obj3648_onTap_runningActionsCount < 0) {
	window.obj3648_onTap_runningActionsCount = 0;
} else if (window.obj3648_onTap_runningActionsCount == 0) {
	obj3648_onTap_actionGroup1();
}
}













































};
obj3648_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3648_onTap_activeActionGroupIndex = -1;
		$("#obj3648").trigger("obj3648_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3648) {
				console.warn("de-queueing event obj3648." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3648").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3648_onTap_activeActionGroupIndex = 1;
	














































};
obj3065_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3065_onTap_activeActionGroupIndex = -1;
		$("#obj3065").trigger("obj3065_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3065) {
				console.warn("de-queueing event obj3065." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3065").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3065_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3068();
function goToPage_3068() {
	window.obj3065_onTap_runningActionsCount = obj3065_onTap_runningActionsCount + 1;

	$("#anchor29")[0].click();
	window.obj3065_onTap_runningActionsCount = window.obj3065_onTap_runningActionsCount - 1;

if (window.obj3065_onTap_runningActionsCount < 0) {
	window.obj3065_onTap_runningActionsCount = 0;
} else if (window.obj3065_onTap_runningActionsCount == 0) {
	obj3065_onTap_actionGroup1();
}
}













































};
obj3065_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3065_onTap_activeActionGroupIndex = -1;
		$("#obj3065").trigger("obj3065_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3065) {
				console.warn("de-queueing event obj3065." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3065").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3065_onTap_activeActionGroupIndex = 1;
	














































};
obj3078_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3078_onTap_activeActionGroupIndex = -1;
		$("#obj3078").trigger("obj3078_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3078) {
				console.warn("de-queueing event obj3078." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3078").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3078_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3078 
hide_3080();
function hide_3080() {
	var selector = "#obj3078";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3078_onTap_runningActionsCount = obj3078_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3078_onTap_runningActionsCount = window.obj3078_onTap_runningActionsCount - 1;

if (window.obj3078_onTap_runningActionsCount < 0) {
	window.obj3078_onTap_runningActionsCount = 0;
} else if (window.obj3078_onTap_runningActionsCount == 0) {
	obj3078_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3080(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3078_onTap_runningActionsCount = window.obj3078_onTap_runningActionsCount - 1;

if (window.obj3078_onTap_runningActionsCount < 0) {
	window.obj3078_onTap_runningActionsCount = 0;
} else if (window.obj3078_onTap_runningActionsCount == 0) {
	obj3078_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3078_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3078_onTap_activeActionGroupIndex = -1;
		$("#obj3078").trigger("obj3078_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3078) {
				console.warn("de-queueing event obj3078." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3078").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3078_onTap_activeActionGroupIndex = 1;
	


//	action: show 
//	selector: #obj3072
(function(){
	window.obj3078_onTap_runningActionsCount = obj3078_onTap_runningActionsCount + 1;


	var selector = "#obj3072";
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
					window.obj3078_onTap_runningActionsCount = window.obj3078_onTap_runningActionsCount - 1;

if (window.obj3078_onTap_runningActionsCount < 0) {
	window.obj3078_onTap_runningActionsCount = 0;
} else if (window.obj3078_onTap_runningActionsCount == 0) {
	obj3078_onTap_actionGroup2();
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
				window.obj3078_onTap_runningActionsCount = window.obj3078_onTap_runningActionsCount - 1;

if (window.obj3078_onTap_runningActionsCount < 0) {
	window.obj3078_onTap_runningActionsCount = 0;
} else if (window.obj3078_onTap_runningActionsCount == 0) {
	obj3078_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3078_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3078_onTap_activeActionGroupIndex = -1;
		$("#obj3078").trigger("obj3078_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3078) {
				console.warn("de-queueing event obj3078." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3078").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3078_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj3648 
hide_3082();
function hide_3082() {
	var selector = "#obj3648";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3078_onTap_runningActionsCount = obj3078_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3078_onTap_runningActionsCount = window.obj3078_onTap_runningActionsCount - 1;

if (window.obj3078_onTap_runningActionsCount < 0) {
	window.obj3078_onTap_runningActionsCount = 0;
} else if (window.obj3078_onTap_runningActionsCount == 0) {
	obj3078_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3082(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3078_onTap_runningActionsCount = window.obj3078_onTap_runningActionsCount - 1;

if (window.obj3078_onTap_runningActionsCount < 0) {
	window.obj3078_onTap_runningActionsCount = 0;
} else if (window.obj3078_onTap_runningActionsCount == 0) {
	obj3078_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3078_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3078_onTap_activeActionGroupIndex = -1;
		$("#obj3078").trigger("obj3078_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3078) {
				console.warn("de-queueing event obj3078." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3078").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3078_onTap_activeActionGroupIndex = 3;
	


//	action: show 
//	selector: #obj3624
(function(){
	window.obj3078_onTap_runningActionsCount = obj3078_onTap_runningActionsCount + 1;


	var selector = "#obj3624";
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
					window.obj3078_onTap_runningActionsCount = window.obj3078_onTap_runningActionsCount - 1;

if (window.obj3078_onTap_runningActionsCount < 0) {
	window.obj3078_onTap_runningActionsCount = 0;
} else if (window.obj3078_onTap_runningActionsCount == 0) {
	obj3078_onTap_actionGroup4();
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
				window.obj3078_onTap_runningActionsCount = window.obj3078_onTap_runningActionsCount - 1;

if (window.obj3078_onTap_runningActionsCount < 0) {
	window.obj3078_onTap_runningActionsCount = 0;
} else if (window.obj3078_onTap_runningActionsCount == 0) {
	obj3078_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3078_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3078_onTap_activeActionGroupIndex = -1;
		$("#obj3078").trigger("obj3078_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3078) {
				console.warn("de-queueing event obj3078." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3078").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3078_onTap_activeActionGroupIndex = 4;
	














































};
obj3090_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3090_onTap_activeActionGroupIndex = -1;
		$("#obj3090").trigger("obj3090_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3090) {
				console.warn("de-queueing event obj3090." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3090").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3090_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj3633
(function(){
	window.obj3090_onTap_runningActionsCount = obj3090_onTap_runningActionsCount + 1;


	var selector = "#obj3633";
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
					window.obj3090_onTap_runningActionsCount = window.obj3090_onTap_runningActionsCount - 1;

if (window.obj3090_onTap_runningActionsCount < 0) {
	window.obj3090_onTap_runningActionsCount = 0;
} else if (window.obj3090_onTap_runningActionsCount == 0) {
	obj3090_onTap_actionGroup1();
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
				window.obj3090_onTap_runningActionsCount = window.obj3090_onTap_runningActionsCount - 1;

if (window.obj3090_onTap_runningActionsCount < 0) {
	window.obj3090_onTap_runningActionsCount = 0;
} else if (window.obj3090_onTap_runningActionsCount == 0) {
	obj3090_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3090_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3090_onTap_activeActionGroupIndex = -1;
		$("#obj3090").trigger("obj3090_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3090) {
				console.warn("de-queueing event obj3090." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3090").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3090_onTap_activeActionGroupIndex = 1;
	







//	action: playMovie
//	target: obj3633 
playMovie_3093();
function playMovie_3093() {
	window.obj3090_onTap_runningActionsCount = obj3090_onTap_runningActionsCount + 1;

	var myVideo = $("#obj3633")[0];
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
		    window.obj3090_onTap_runningActionsCount = window.obj3090_onTap_runningActionsCount - 1;

if (window.obj3090_onTap_runningActionsCount < 0) {
	window.obj3090_onTap_runningActionsCount = 0;
} else if (window.obj3090_onTap_runningActionsCount == 0) {
	obj3090_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj3090_onTap_runningActionsCount = window.obj3090_onTap_runningActionsCount - 1;

if (window.obj3090_onTap_runningActionsCount < 0) {
	window.obj3090_onTap_runningActionsCount = 0;
} else if (window.obj3090_onTap_runningActionsCount == 0) {
	obj3090_onTap_actionGroup2();
}
	}
}






































};
obj3090_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3090_onTap_activeActionGroupIndex = -1;
		$("#obj3090").trigger("obj3090_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3090) {
				console.warn("de-queueing event obj3090." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3090").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3090_onTap_activeActionGroupIndex = 2;
	


//	action: show 
//	selector: #obj3084
(function(){
	window.obj3090_onTap_runningActionsCount = obj3090_onTap_runningActionsCount + 1;


	var selector = "#obj3084";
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
					window.obj3090_onTap_runningActionsCount = window.obj3090_onTap_runningActionsCount - 1;

if (window.obj3090_onTap_runningActionsCount < 0) {
	window.obj3090_onTap_runningActionsCount = 0;
} else if (window.obj3090_onTap_runningActionsCount == 0) {
	obj3090_onTap_actionGroup3();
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
				window.obj3090_onTap_runningActionsCount = window.obj3090_onTap_runningActionsCount - 1;

if (window.obj3090_onTap_runningActionsCount < 0) {
	window.obj3090_onTap_runningActionsCount = 0;
} else if (window.obj3090_onTap_runningActionsCount == 0) {
	obj3090_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3090_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3090_onTap_activeActionGroupIndex = -1;
		$("#obj3090").trigger("obj3090_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3090) {
				console.warn("de-queueing event obj3090." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3090").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3090_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj3090 
hide_3095();
function hide_3095() {
	var selector = "#obj3090";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3090_onTap_runningActionsCount = obj3090_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3090_onTap_runningActionsCount = window.obj3090_onTap_runningActionsCount - 1;

if (window.obj3090_onTap_runningActionsCount < 0) {
	window.obj3090_onTap_runningActionsCount = 0;
} else if (window.obj3090_onTap_runningActionsCount == 0) {
	obj3090_onTap_actionGroup4();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3095(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3090_onTap_runningActionsCount = window.obj3090_onTap_runningActionsCount - 1;

if (window.obj3090_onTap_runningActionsCount < 0) {
	window.obj3090_onTap_runningActionsCount = 0;
} else if (window.obj3090_onTap_runningActionsCount == 0) {
	obj3090_onTap_actionGroup4();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3090_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3090_onTap_activeActionGroupIndex = -1;
		$("#obj3090").trigger("obj3090_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3090) {
				console.warn("de-queueing event obj3090." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3090").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3090_onTap_activeActionGroupIndex = 4;
	














































};
obj3084_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3084_onTap_activeActionGroupIndex = -1;
		$("#obj3084").trigger("obj3084_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3084) {
				console.warn("de-queueing event obj3084." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3084").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3084_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj3090
(function(){
	window.obj3084_onTap_runningActionsCount = obj3084_onTap_runningActionsCount + 1;


	var selector = "#obj3090";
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
					window.obj3084_onTap_runningActionsCount = window.obj3084_onTap_runningActionsCount - 1;

if (window.obj3084_onTap_runningActionsCount < 0) {
	window.obj3084_onTap_runningActionsCount = 0;
} else if (window.obj3084_onTap_runningActionsCount == 0) {
	obj3084_onTap_actionGroup1();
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
				window.obj3084_onTap_runningActionsCount = window.obj3084_onTap_runningActionsCount - 1;

if (window.obj3084_onTap_runningActionsCount < 0) {
	window.obj3084_onTap_runningActionsCount = 0;
} else if (window.obj3084_onTap_runningActionsCount == 0) {
	obj3084_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3084_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3084_onTap_activeActionGroupIndex = -1;
		$("#obj3084").trigger("obj3084_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3084) {
				console.warn("de-queueing event obj3084." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3084").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3084_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj3084 
hide_3087();
function hide_3087() {
	var selector = "#obj3084";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3084_onTap_runningActionsCount = obj3084_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3084_onTap_runningActionsCount = window.obj3084_onTap_runningActionsCount - 1;

if (window.obj3084_onTap_runningActionsCount < 0) {
	window.obj3084_onTap_runningActionsCount = 0;
} else if (window.obj3084_onTap_runningActionsCount == 0) {
	obj3084_onTap_actionGroup2();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3087(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3084_onTap_runningActionsCount = window.obj3084_onTap_runningActionsCount - 1;

if (window.obj3084_onTap_runningActionsCount < 0) {
	window.obj3084_onTap_runningActionsCount = 0;
} else if (window.obj3084_onTap_runningActionsCount == 0) {
	obj3084_onTap_actionGroup2();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3084_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3084_onTap_activeActionGroupIndex = -1;
		$("#obj3084").trigger("obj3084_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3084) {
				console.warn("de-queueing event obj3084." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3084").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3084_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj3633 
hide_3088();
function hide_3088() {
	var selector = "#obj3633";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3084_onTap_runningActionsCount = obj3084_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3084_onTap_runningActionsCount = window.obj3084_onTap_runningActionsCount - 1;

if (window.obj3084_onTap_runningActionsCount < 0) {
	window.obj3084_onTap_runningActionsCount = 0;
} else if (window.obj3084_onTap_runningActionsCount == 0) {
	obj3084_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3088(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3084_onTap_runningActionsCount = window.obj3084_onTap_runningActionsCount - 1;

if (window.obj3084_onTap_runningActionsCount < 0) {
	window.obj3084_onTap_runningActionsCount = 0;
} else if (window.obj3084_onTap_runningActionsCount == 0) {
	obj3084_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}







//	action: stopMovie 
//	target: obj3633 
stopMovie_3089();
function stopMovie_3089() {
	window.obj3084_onTap_runningActionsCount = obj3084_onTap_runningActionsCount + 1;

	var myVideo = $("#obj3633")[0];
	myVideo.pause();
	window.obj3084_onTap_runningActionsCount = window.obj3084_onTap_runningActionsCount - 1;

if (window.obj3084_onTap_runningActionsCount < 0) {
	window.obj3084_onTap_runningActionsCount = 0;
} else if (window.obj3084_onTap_runningActionsCount == 0) {
	obj3084_onTap_actionGroup3();
}
}




































};
obj3084_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3084_onTap_activeActionGroupIndex = -1;
		$("#obj3084").trigger("obj3084_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3084) {
				console.warn("de-queueing event obj3084." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3084").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3084_onTap_activeActionGroupIndex = 3;
	














































};
obj3072_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3072_onTap_activeActionGroupIndex = -1;
		$("#obj3072").trigger("obj3072_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3072) {
				console.warn("de-queueing event obj3072." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3072").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3072_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3072 
hide_3074();
function hide_3074() {
	var selector = "#obj3072";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3072_onTap_runningActionsCount = obj3072_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3072_onTap_runningActionsCount = window.obj3072_onTap_runningActionsCount - 1;

if (window.obj3072_onTap_runningActionsCount < 0) {
	window.obj3072_onTap_runningActionsCount = 0;
} else if (window.obj3072_onTap_runningActionsCount == 0) {
	obj3072_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3074(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3072_onTap_runningActionsCount = window.obj3072_onTap_runningActionsCount - 1;

if (window.obj3072_onTap_runningActionsCount < 0) {
	window.obj3072_onTap_runningActionsCount = 0;
} else if (window.obj3072_onTap_runningActionsCount == 0) {
	obj3072_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: hide
//	selector: obj#obj3624 
hide_3076();
function hide_3076() {
	var selector = "#obj3624";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3072_onTap_runningActionsCount = obj3072_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3072_onTap_runningActionsCount = window.obj3072_onTap_runningActionsCount - 1;

if (window.obj3072_onTap_runningActionsCount < 0) {
	window.obj3072_onTap_runningActionsCount = 0;
} else if (window.obj3072_onTap_runningActionsCount == 0) {
	obj3072_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3076(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3072_onTap_runningActionsCount = window.obj3072_onTap_runningActionsCount - 1;

if (window.obj3072_onTap_runningActionsCount < 0) {
	window.obj3072_onTap_runningActionsCount = 0;
} else if (window.obj3072_onTap_runningActionsCount == 0) {
	obj3072_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: show 
//	selector: #obj3078
(function(){
	window.obj3072_onTap_runningActionsCount = obj3072_onTap_runningActionsCount + 1;


	var selector = "#obj3078";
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
					window.obj3072_onTap_runningActionsCount = window.obj3072_onTap_runningActionsCount - 1;

if (window.obj3072_onTap_runningActionsCount < 0) {
	window.obj3072_onTap_runningActionsCount = 0;
} else if (window.obj3072_onTap_runningActionsCount == 0) {
	obj3072_onTap_actionGroup1();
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
				window.obj3072_onTap_runningActionsCount = window.obj3072_onTap_runningActionsCount - 1;

if (window.obj3072_onTap_runningActionsCount < 0) {
	window.obj3072_onTap_runningActionsCount = 0;
} else if (window.obj3072_onTap_runningActionsCount == 0) {
	obj3072_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3072_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3072_onTap_activeActionGroupIndex = -1;
		$("#obj3072").trigger("obj3072_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3072) {
				console.warn("de-queueing event obj3072." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3072").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3072_onTap_activeActionGroupIndex = 1;
	


//	action: show 
//	selector: #obj3648
(function(){
	window.obj3072_onTap_runningActionsCount = obj3072_onTap_runningActionsCount + 1;


	var selector = "#obj3648";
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
					window.obj3072_onTap_runningActionsCount = window.obj3072_onTap_runningActionsCount - 1;

if (window.obj3072_onTap_runningActionsCount < 0) {
	window.obj3072_onTap_runningActionsCount = 0;
} else if (window.obj3072_onTap_runningActionsCount == 0) {
	obj3072_onTap_actionGroup2();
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
				window.obj3072_onTap_runningActionsCount = window.obj3072_onTap_runningActionsCount - 1;

if (window.obj3072_onTap_runningActionsCount < 0) {
	window.obj3072_onTap_runningActionsCount = 0;
} else if (window.obj3072_onTap_runningActionsCount == 0) {
	obj3072_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3072_onTap_actionGroup2 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3072_onTap_activeActionGroupIndex = -1;
		$("#obj3072").trigger("obj3072_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3072) {
				console.warn("de-queueing event obj3072." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3072").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3072_onTap_activeActionGroupIndex = 2;
	














































};
obj3103_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3103_onTap_activeActionGroupIndex = -1;
		$("#obj3103").trigger("obj3103_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3103) {
				console.warn("de-queueing event obj3103." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3103").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3103_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3105();
function goToPage_3105() {
	window.obj3103_onTap_runningActionsCount = obj3103_onTap_runningActionsCount + 1;

	$("#anchor30")[0].click();
	window.obj3103_onTap_runningActionsCount = window.obj3103_onTap_runningActionsCount - 1;

if (window.obj3103_onTap_runningActionsCount < 0) {
	window.obj3103_onTap_runningActionsCount = 0;
} else if (window.obj3103_onTap_runningActionsCount == 0) {
	obj3103_onTap_actionGroup1();
}
}













































};
obj3103_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3103_onTap_activeActionGroupIndex = -1;
		$("#obj3103").trigger("obj3103_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3103) {
				console.warn("de-queueing event obj3103." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3103").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3103_onTap_activeActionGroupIndex = 1;
	














































};
obj3099_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3099_onTap_activeActionGroupIndex = -1;
		$("#obj3099").trigger("obj3099_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3099) {
				console.warn("de-queueing event obj3099." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3099").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3099_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3102();
function goToPage_3102() {
	window.obj3099_onTap_runningActionsCount = obj3099_onTap_runningActionsCount + 1;

	$("#anchor31")[0].click();
	window.obj3099_onTap_runningActionsCount = window.obj3099_onTap_runningActionsCount - 1;

if (window.obj3099_onTap_runningActionsCount < 0) {
	window.obj3099_onTap_runningActionsCount = 0;
} else if (window.obj3099_onTap_runningActionsCount == 0) {
	obj3099_onTap_actionGroup1();
}
}













































};
obj3099_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3099_onTap_activeActionGroupIndex = -1;
		$("#obj3099").trigger("obj3099_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3099) {
				console.warn("de-queueing event obj3099." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3099").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3099_onTap_activeActionGroupIndex = 1;
	














































};
obj3069_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3069_onTap_activeActionGroupIndex = -1;
		$("#obj3069").trigger("obj3069_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3069) {
				console.warn("de-queueing event obj3069." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3069").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3069_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3071();
function goToPage_3071() {
	window.obj3069_onTap_runningActionsCount = obj3069_onTap_runningActionsCount + 1;

	$("#anchor32")[0].click();
	window.obj3069_onTap_runningActionsCount = window.obj3069_onTap_runningActionsCount - 1;

if (window.obj3069_onTap_runningActionsCount < 0) {
	window.obj3069_onTap_runningActionsCount = 0;
} else if (window.obj3069_onTap_runningActionsCount == 0) {
	obj3069_onTap_actionGroup1();
}
}













































};
obj3069_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3069_onTap_activeActionGroupIndex = -1;
		$("#obj3069").trigger("obj3069_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3069) {
				console.warn("de-queueing event obj3069." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3069").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3069_onTap_activeActionGroupIndex = 1;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		






























































/*
 *
 *   obj3648: Event Touch Down
 *
 */

$("#obj3648").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3648_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3648_onTap is still running");
	return;
}
var obj3648_onTap_runningActionsCount = 0;
var obj3648_onTap_loopCount = 0;
obj3648_onTap_actionGroup0();
});

















































































































/*
 *
 *   obj3065: Event Touch Down
 *
 */

$("#obj3065").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3065_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3065_onTap is still running");
	return;
}
var obj3065_onTap_runningActionsCount = 0;
var obj3065_onTap_loopCount = 0;
obj3065_onTap_actionGroup0();
});


















/*
 *
 *   obj3078: Event Touch Down
 *
 */

$("#obj3078").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3078_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3078_onTap is still running");
	return;
}
var obj3078_onTap_runningActionsCount = 0;
var obj3078_onTap_loopCount = 0;
obj3078_onTap_actionGroup0();
});





































/*
 *
 *   obj3090: Event Touch Down
 *
 */

$("#obj3090").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3090_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3090_onTap is still running");
	return;
}
var obj3090_onTap_runningActionsCount = 0;
var obj3090_onTap_loopCount = 0;
obj3090_onTap_actionGroup0();
});


















/*
 *
 *   obj3084: Event Touch Down
 *
 */

$("#obj3084").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3084_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3084_onTap is still running");
	return;
}
var obj3084_onTap_runningActionsCount = 0;
var obj3084_onTap_loopCount = 0;
obj3084_onTap_actionGroup0();
});


















/*
 *
 *   obj3072: Event Touch Down
 *
 */

$("#obj3072").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3072_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3072_onTap is still running");
	return;
}
var obj3072_onTap_runningActionsCount = 0;
var obj3072_onTap_loopCount = 0;
obj3072_onTap_actionGroup0();
});


















/*
 *
 *   obj3103: Event Touch Down
 *
 */

$("#obj3103").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3103_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3103_onTap is still running");
	return;
}
var obj3103_onTap_runningActionsCount = 0;
var obj3103_onTap_loopCount = 0;
obj3103_onTap_actionGroup0();
});


















/*
 *
 *   obj3099: Event Touch Down
 *
 */

$("#obj3099").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3099_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3099_onTap is still running");
	return;
}
var obj3099_onTap_runningActionsCount = 0;
var obj3099_onTap_loopCount = 0;
obj3099_onTap_actionGroup0();
});


















/*
 *
 *   obj3069: Event Touch Down
 *
 */

$("#obj3069").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3069_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3069_onTap is still running");
	return;
}
var obj3069_onTap_runningActionsCount = 0;
var obj3069_onTap_loopCount = 0;
obj3069_onTap_actionGroup0();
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
	
$("#obj2971").trigger('SCEventShow');
$("#obj1957").trigger('SCEventShow');
$("#obj1959").trigger('SCEventShow');
$("#obj3648").trigger('SCEventShow');
$("#obj1961").trigger('SCEventShow');
$("#obj1963").trigger('SCEventShow');
$("#obj3106").trigger('SCEventShow');
$("#obj3065").trigger('SCEventShow');
$("#obj3078").trigger('SCEventShow');
$("#obj3096").trigger('SCEventShow');
$("#obj3090").trigger('SCEventShow');
$("#obj3103").trigger('SCEventShow');
$("#obj3099").trigger('SCEventShow');
$("#obj3069").trigger('SCEventShow');
	

});