pubcoder.projectID = pubcoder.projectID || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.id = pubcoder.project.id || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.title = pubcoder.project.title || "Momo and the Leopards";
pubcoder.page.id = pubcoder.page.id || 2070;
pubcoder.page.title = pubcoder.page.title || "Page 5";
pubcoder.page.number = pubcoder.page.number || 6;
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
var obj3194_onTap_activeActionGroupIndex = -1;
var obj3194_onTap_runningActionsCount = 0;
var obj3194_onTap_loopCount = 0;
var obj3207_onTap_activeActionGroupIndex = -1;
var obj3207_onTap_runningActionsCount = 0;
var obj3207_onTap_loopCount = 0;
var obj3219_onTap_activeActionGroupIndex = -1;
var obj3219_onTap_runningActionsCount = 0;
var obj3219_onTap_loopCount = 0;
var obj3213_onTap_activeActionGroupIndex = -1;
var obj3213_onTap_runningActionsCount = 0;
var obj3213_onTap_loopCount = 0;
var obj3201_onTap_activeActionGroupIndex = -1;
var obj3201_onTap_runningActionsCount = 0;
var obj3201_onTap_loopCount = 0;
var obj3232_onTap_activeActionGroupIndex = -1;
var obj3232_onTap_runningActionsCount = 0;
var obj3232_onTap_loopCount = 0;
var obj3228_onTap_activeActionGroupIndex = -1;
var obj3228_onTap_runningActionsCount = 0;
var obj3228_onTap_loopCount = 0;
var obj3198_onTap_activeActionGroupIndex = -1;
var obj3198_onTap_runningActionsCount = 0;
var obj3198_onTap_loopCount = 0;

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
		
obj3194_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3194_onTap_activeActionGroupIndex = -1;
		$("#obj3194").trigger("obj3194_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3194) {
				console.warn("de-queueing event obj3194." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3194").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3194_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3197();
function goToPage_3197() {
	window.obj3194_onTap_runningActionsCount = obj3194_onTap_runningActionsCount + 1;

	$("#anchor52")[0].click();
	window.obj3194_onTap_runningActionsCount = window.obj3194_onTap_runningActionsCount - 1;

if (window.obj3194_onTap_runningActionsCount < 0) {
	window.obj3194_onTap_runningActionsCount = 0;
} else if (window.obj3194_onTap_runningActionsCount == 0) {
	obj3194_onTap_actionGroup1();
}
}













































};
obj3194_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3194_onTap_activeActionGroupIndex = -1;
		$("#obj3194").trigger("obj3194_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3194) {
				console.warn("de-queueing event obj3194." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3194").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3194_onTap_activeActionGroupIndex = 1;
	














































};
obj3207_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3207_onTap_activeActionGroupIndex = -1;
		$("#obj3207").trigger("obj3207_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3207) {
				console.warn("de-queueing event obj3207." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3207").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3207_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3207 
hide_3209();
function hide_3209() {
	var selector = "#obj3207";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3207_onTap_runningActionsCount = obj3207_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3207_onTap_runningActionsCount = window.obj3207_onTap_runningActionsCount - 1;

if (window.obj3207_onTap_runningActionsCount < 0) {
	window.obj3207_onTap_runningActionsCount = 0;
} else if (window.obj3207_onTap_runningActionsCount == 0) {
	obj3207_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3209(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3207_onTap_runningActionsCount = window.obj3207_onTap_runningActionsCount - 1;

if (window.obj3207_onTap_runningActionsCount < 0) {
	window.obj3207_onTap_runningActionsCount = 0;
} else if (window.obj3207_onTap_runningActionsCount == 0) {
	obj3207_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3207_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3207_onTap_activeActionGroupIndex = -1;
		$("#obj3207").trigger("obj3207_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3207) {
				console.warn("de-queueing event obj3207." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3207").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3207_onTap_activeActionGroupIndex = 1;
	


//	action: show 
//	selector: #obj3201
(function(){
	window.obj3207_onTap_runningActionsCount = obj3207_onTap_runningActionsCount + 1;


	var selector = "#obj3201";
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
					window.obj3207_onTap_runningActionsCount = window.obj3207_onTap_runningActionsCount - 1;

if (window.obj3207_onTap_runningActionsCount < 0) {
	window.obj3207_onTap_runningActionsCount = 0;
} else if (window.obj3207_onTap_runningActionsCount == 0) {
	obj3207_onTap_actionGroup2();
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
				window.obj3207_onTap_runningActionsCount = window.obj3207_onTap_runningActionsCount - 1;

if (window.obj3207_onTap_runningActionsCount < 0) {
	window.obj3207_onTap_runningActionsCount = 0;
} else if (window.obj3207_onTap_runningActionsCount == 0) {
	obj3207_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3207_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3207_onTap_activeActionGroupIndex = -1;
		$("#obj3207").trigger("obj3207_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3207) {
				console.warn("de-queueing event obj3207." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3207").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3207_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj3650 
hide_3211();
function hide_3211() {
	var selector = "#obj3650";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3207_onTap_runningActionsCount = obj3207_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3207_onTap_runningActionsCount = window.obj3207_onTap_runningActionsCount - 1;

if (window.obj3207_onTap_runningActionsCount < 0) {
	window.obj3207_onTap_runningActionsCount = 0;
} else if (window.obj3207_onTap_runningActionsCount == 0) {
	obj3207_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3211(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3207_onTap_runningActionsCount = window.obj3207_onTap_runningActionsCount - 1;

if (window.obj3207_onTap_runningActionsCount < 0) {
	window.obj3207_onTap_runningActionsCount = 0;
} else if (window.obj3207_onTap_runningActionsCount == 0) {
	obj3207_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3207_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3207_onTap_activeActionGroupIndex = -1;
		$("#obj3207").trigger("obj3207_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3207) {
				console.warn("de-queueing event obj3207." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3207").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3207_onTap_activeActionGroupIndex = 3;
	


//	action: show 
//	selector: #obj3646
(function(){
	window.obj3207_onTap_runningActionsCount = obj3207_onTap_runningActionsCount + 1;


	var selector = "#obj3646";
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
					window.obj3207_onTap_runningActionsCount = window.obj3207_onTap_runningActionsCount - 1;

if (window.obj3207_onTap_runningActionsCount < 0) {
	window.obj3207_onTap_runningActionsCount = 0;
} else if (window.obj3207_onTap_runningActionsCount == 0) {
	obj3207_onTap_actionGroup4();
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
				window.obj3207_onTap_runningActionsCount = window.obj3207_onTap_runningActionsCount - 1;

if (window.obj3207_onTap_runningActionsCount < 0) {
	window.obj3207_onTap_runningActionsCount = 0;
} else if (window.obj3207_onTap_runningActionsCount == 0) {
	obj3207_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3207_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3207_onTap_activeActionGroupIndex = -1;
		$("#obj3207").trigger("obj3207_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3207) {
				console.warn("de-queueing event obj3207." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3207").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3207_onTap_activeActionGroupIndex = 4;
	














































};
obj3219_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3219_onTap_activeActionGroupIndex = -1;
		$("#obj3219").trigger("obj3219_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3219) {
				console.warn("de-queueing event obj3219." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3219").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3219_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj3642
(function(){
	window.obj3219_onTap_runningActionsCount = obj3219_onTap_runningActionsCount + 1;


	var selector = "#obj3642";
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
					window.obj3219_onTap_runningActionsCount = window.obj3219_onTap_runningActionsCount - 1;

if (window.obj3219_onTap_runningActionsCount < 0) {
	window.obj3219_onTap_runningActionsCount = 0;
} else if (window.obj3219_onTap_runningActionsCount == 0) {
	obj3219_onTap_actionGroup1();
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
				window.obj3219_onTap_runningActionsCount = window.obj3219_onTap_runningActionsCount - 1;

if (window.obj3219_onTap_runningActionsCount < 0) {
	window.obj3219_onTap_runningActionsCount = 0;
} else if (window.obj3219_onTap_runningActionsCount == 0) {
	obj3219_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3219_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3219_onTap_activeActionGroupIndex = -1;
		$("#obj3219").trigger("obj3219_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3219) {
				console.warn("de-queueing event obj3219." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3219").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3219_onTap_activeActionGroupIndex = 1;
	







//	action: playMovie
//	target: obj3642 
playMovie_3222();
function playMovie_3222() {
	window.obj3219_onTap_runningActionsCount = obj3219_onTap_runningActionsCount + 1;

	var myVideo = $("#obj3642")[0];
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
		    window.obj3219_onTap_runningActionsCount = window.obj3219_onTap_runningActionsCount - 1;

if (window.obj3219_onTap_runningActionsCount < 0) {
	window.obj3219_onTap_runningActionsCount = 0;
} else if (window.obj3219_onTap_runningActionsCount == 0) {
	obj3219_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj3219_onTap_runningActionsCount = window.obj3219_onTap_runningActionsCount - 1;

if (window.obj3219_onTap_runningActionsCount < 0) {
	window.obj3219_onTap_runningActionsCount = 0;
} else if (window.obj3219_onTap_runningActionsCount == 0) {
	obj3219_onTap_actionGroup2();
}
	}
}






































};
obj3219_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3219_onTap_activeActionGroupIndex = -1;
		$("#obj3219").trigger("obj3219_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3219) {
				console.warn("de-queueing event obj3219." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3219").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3219_onTap_activeActionGroupIndex = 2;
	


//	action: show 
//	selector: #obj3213
(function(){
	window.obj3219_onTap_runningActionsCount = obj3219_onTap_runningActionsCount + 1;


	var selector = "#obj3213";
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
					window.obj3219_onTap_runningActionsCount = window.obj3219_onTap_runningActionsCount - 1;

if (window.obj3219_onTap_runningActionsCount < 0) {
	window.obj3219_onTap_runningActionsCount = 0;
} else if (window.obj3219_onTap_runningActionsCount == 0) {
	obj3219_onTap_actionGroup3();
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
				window.obj3219_onTap_runningActionsCount = window.obj3219_onTap_runningActionsCount - 1;

if (window.obj3219_onTap_runningActionsCount < 0) {
	window.obj3219_onTap_runningActionsCount = 0;
} else if (window.obj3219_onTap_runningActionsCount == 0) {
	obj3219_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3219_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3219_onTap_activeActionGroupIndex = -1;
		$("#obj3219").trigger("obj3219_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3219) {
				console.warn("de-queueing event obj3219." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3219").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3219_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj3219 
hide_3224();
function hide_3224() {
	var selector = "#obj3219";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3219_onTap_runningActionsCount = obj3219_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3219_onTap_runningActionsCount = window.obj3219_onTap_runningActionsCount - 1;

if (window.obj3219_onTap_runningActionsCount < 0) {
	window.obj3219_onTap_runningActionsCount = 0;
} else if (window.obj3219_onTap_runningActionsCount == 0) {
	obj3219_onTap_actionGroup4();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3224(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3219_onTap_runningActionsCount = window.obj3219_onTap_runningActionsCount - 1;

if (window.obj3219_onTap_runningActionsCount < 0) {
	window.obj3219_onTap_runningActionsCount = 0;
} else if (window.obj3219_onTap_runningActionsCount == 0) {
	obj3219_onTap_actionGroup4();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3219_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3219_onTap_activeActionGroupIndex = -1;
		$("#obj3219").trigger("obj3219_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3219) {
				console.warn("de-queueing event obj3219." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3219").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3219_onTap_activeActionGroupIndex = 4;
	














































};
obj3213_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3213_onTap_activeActionGroupIndex = -1;
		$("#obj3213").trigger("obj3213_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3213) {
				console.warn("de-queueing event obj3213." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3213").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3213_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj3219
(function(){
	window.obj3213_onTap_runningActionsCount = obj3213_onTap_runningActionsCount + 1;


	var selector = "#obj3219";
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
					window.obj3213_onTap_runningActionsCount = window.obj3213_onTap_runningActionsCount - 1;

if (window.obj3213_onTap_runningActionsCount < 0) {
	window.obj3213_onTap_runningActionsCount = 0;
} else if (window.obj3213_onTap_runningActionsCount == 0) {
	obj3213_onTap_actionGroup1();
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
				window.obj3213_onTap_runningActionsCount = window.obj3213_onTap_runningActionsCount - 1;

if (window.obj3213_onTap_runningActionsCount < 0) {
	window.obj3213_onTap_runningActionsCount = 0;
} else if (window.obj3213_onTap_runningActionsCount == 0) {
	obj3213_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3213_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3213_onTap_activeActionGroupIndex = -1;
		$("#obj3213").trigger("obj3213_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3213) {
				console.warn("de-queueing event obj3213." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3213").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3213_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj3213 
hide_3216();
function hide_3216() {
	var selector = "#obj3213";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3213_onTap_runningActionsCount = obj3213_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3213_onTap_runningActionsCount = window.obj3213_onTap_runningActionsCount - 1;

if (window.obj3213_onTap_runningActionsCount < 0) {
	window.obj3213_onTap_runningActionsCount = 0;
} else if (window.obj3213_onTap_runningActionsCount == 0) {
	obj3213_onTap_actionGroup2();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3216(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3213_onTap_runningActionsCount = window.obj3213_onTap_runningActionsCount - 1;

if (window.obj3213_onTap_runningActionsCount < 0) {
	window.obj3213_onTap_runningActionsCount = 0;
} else if (window.obj3213_onTap_runningActionsCount == 0) {
	obj3213_onTap_actionGroup2();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3213_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3213_onTap_activeActionGroupIndex = -1;
		$("#obj3213").trigger("obj3213_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3213) {
				console.warn("de-queueing event obj3213." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3213").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3213_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj3642 
hide_3217();
function hide_3217() {
	var selector = "#obj3642";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3213_onTap_runningActionsCount = obj3213_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3213_onTap_runningActionsCount = window.obj3213_onTap_runningActionsCount - 1;

if (window.obj3213_onTap_runningActionsCount < 0) {
	window.obj3213_onTap_runningActionsCount = 0;
} else if (window.obj3213_onTap_runningActionsCount == 0) {
	obj3213_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3217(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3213_onTap_runningActionsCount = window.obj3213_onTap_runningActionsCount - 1;

if (window.obj3213_onTap_runningActionsCount < 0) {
	window.obj3213_onTap_runningActionsCount = 0;
} else if (window.obj3213_onTap_runningActionsCount == 0) {
	obj3213_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}







//	action: stopMovie 
//	target: obj3642 
stopMovie_3218();
function stopMovie_3218() {
	window.obj3213_onTap_runningActionsCount = obj3213_onTap_runningActionsCount + 1;

	var myVideo = $("#obj3642")[0];
	myVideo.pause();
	window.obj3213_onTap_runningActionsCount = window.obj3213_onTap_runningActionsCount - 1;

if (window.obj3213_onTap_runningActionsCount < 0) {
	window.obj3213_onTap_runningActionsCount = 0;
} else if (window.obj3213_onTap_runningActionsCount == 0) {
	obj3213_onTap_actionGroup3();
}
}




































};
obj3213_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3213_onTap_activeActionGroupIndex = -1;
		$("#obj3213").trigger("obj3213_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3213) {
				console.warn("de-queueing event obj3213." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3213").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3213_onTap_activeActionGroupIndex = 3;
	














































};
obj3201_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3201_onTap_activeActionGroupIndex = -1;
		$("#obj3201").trigger("obj3201_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3201) {
				console.warn("de-queueing event obj3201." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3201").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3201_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3201 
hide_3203();
function hide_3203() {
	var selector = "#obj3201";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3201_onTap_runningActionsCount = obj3201_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3201_onTap_runningActionsCount = window.obj3201_onTap_runningActionsCount - 1;

if (window.obj3201_onTap_runningActionsCount < 0) {
	window.obj3201_onTap_runningActionsCount = 0;
} else if (window.obj3201_onTap_runningActionsCount == 0) {
	obj3201_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3203(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3201_onTap_runningActionsCount = window.obj3201_onTap_runningActionsCount - 1;

if (window.obj3201_onTap_runningActionsCount < 0) {
	window.obj3201_onTap_runningActionsCount = 0;
} else if (window.obj3201_onTap_runningActionsCount == 0) {
	obj3201_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: hide
//	selector: obj#obj3646 
hide_3205();
function hide_3205() {
	var selector = "#obj3646";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3201_onTap_runningActionsCount = obj3201_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3201_onTap_runningActionsCount = window.obj3201_onTap_runningActionsCount - 1;

if (window.obj3201_onTap_runningActionsCount < 0) {
	window.obj3201_onTap_runningActionsCount = 0;
} else if (window.obj3201_onTap_runningActionsCount == 0) {
	obj3201_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3205(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3201_onTap_runningActionsCount = window.obj3201_onTap_runningActionsCount - 1;

if (window.obj3201_onTap_runningActionsCount < 0) {
	window.obj3201_onTap_runningActionsCount = 0;
} else if (window.obj3201_onTap_runningActionsCount == 0) {
	obj3201_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: show 
//	selector: #obj3207
(function(){
	window.obj3201_onTap_runningActionsCount = obj3201_onTap_runningActionsCount + 1;


	var selector = "#obj3207";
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
					window.obj3201_onTap_runningActionsCount = window.obj3201_onTap_runningActionsCount - 1;

if (window.obj3201_onTap_runningActionsCount < 0) {
	window.obj3201_onTap_runningActionsCount = 0;
} else if (window.obj3201_onTap_runningActionsCount == 0) {
	obj3201_onTap_actionGroup1();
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
				window.obj3201_onTap_runningActionsCount = window.obj3201_onTap_runningActionsCount - 1;

if (window.obj3201_onTap_runningActionsCount < 0) {
	window.obj3201_onTap_runningActionsCount = 0;
} else if (window.obj3201_onTap_runningActionsCount == 0) {
	obj3201_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3201_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3201_onTap_activeActionGroupIndex = -1;
		$("#obj3201").trigger("obj3201_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3201) {
				console.warn("de-queueing event obj3201." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3201").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3201_onTap_activeActionGroupIndex = 1;
	


//	action: show 
//	selector: #obj3650
(function(){
	window.obj3201_onTap_runningActionsCount = obj3201_onTap_runningActionsCount + 1;


	var selector = "#obj3650";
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
					window.obj3201_onTap_runningActionsCount = window.obj3201_onTap_runningActionsCount - 1;

if (window.obj3201_onTap_runningActionsCount < 0) {
	window.obj3201_onTap_runningActionsCount = 0;
} else if (window.obj3201_onTap_runningActionsCount == 0) {
	obj3201_onTap_actionGroup2();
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
				window.obj3201_onTap_runningActionsCount = window.obj3201_onTap_runningActionsCount - 1;

if (window.obj3201_onTap_runningActionsCount < 0) {
	window.obj3201_onTap_runningActionsCount = 0;
} else if (window.obj3201_onTap_runningActionsCount == 0) {
	obj3201_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3201_onTap_actionGroup2 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3201_onTap_activeActionGroupIndex = -1;
		$("#obj3201").trigger("obj3201_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3201) {
				console.warn("de-queueing event obj3201." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3201").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3201_onTap_activeActionGroupIndex = 2;
	














































};
obj3232_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3232_onTap_activeActionGroupIndex = -1;
		$("#obj3232").trigger("obj3232_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3232) {
				console.warn("de-queueing event obj3232." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3232").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3232_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3234();
function goToPage_3234() {
	window.obj3232_onTap_runningActionsCount = obj3232_onTap_runningActionsCount + 1;

	$("#anchor53")[0].click();
	window.obj3232_onTap_runningActionsCount = window.obj3232_onTap_runningActionsCount - 1;

if (window.obj3232_onTap_runningActionsCount < 0) {
	window.obj3232_onTap_runningActionsCount = 0;
} else if (window.obj3232_onTap_runningActionsCount == 0) {
	obj3232_onTap_actionGroup1();
}
}













































};
obj3232_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3232_onTap_activeActionGroupIndex = -1;
		$("#obj3232").trigger("obj3232_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3232) {
				console.warn("de-queueing event obj3232." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3232").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3232_onTap_activeActionGroupIndex = 1;
	














































};
obj3228_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3228_onTap_activeActionGroupIndex = -1;
		$("#obj3228").trigger("obj3228_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3228) {
				console.warn("de-queueing event obj3228." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3228").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3228_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3231();
function goToPage_3231() {
	window.obj3228_onTap_runningActionsCount = obj3228_onTap_runningActionsCount + 1;

	$("#anchor54")[0].click();
	window.obj3228_onTap_runningActionsCount = window.obj3228_onTap_runningActionsCount - 1;

if (window.obj3228_onTap_runningActionsCount < 0) {
	window.obj3228_onTap_runningActionsCount = 0;
} else if (window.obj3228_onTap_runningActionsCount == 0) {
	obj3228_onTap_actionGroup1();
}
}













































};
obj3228_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3228_onTap_activeActionGroupIndex = -1;
		$("#obj3228").trigger("obj3228_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3228) {
				console.warn("de-queueing event obj3228." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3228").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3228_onTap_activeActionGroupIndex = 1;
	














































};
obj3198_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3198_onTap_activeActionGroupIndex = -1;
		$("#obj3198").trigger("obj3198_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3198) {
				console.warn("de-queueing event obj3198." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3198").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3198_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3200();
function goToPage_3200() {
	window.obj3198_onTap_runningActionsCount = obj3198_onTap_runningActionsCount + 1;

	$("#anchor55")[0].click();
	window.obj3198_onTap_runningActionsCount = window.obj3198_onTap_runningActionsCount - 1;

if (window.obj3198_onTap_runningActionsCount < 0) {
	window.obj3198_onTap_runningActionsCount = 0;
} else if (window.obj3198_onTap_runningActionsCount == 0) {
	obj3198_onTap_actionGroup1();
}
}













































};
obj3198_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3198_onTap_activeActionGroupIndex = -1;
		$("#obj3198").trigger("obj3198_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3198) {
				console.warn("de-queueing event obj3198." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3198").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3198_onTap_activeActionGroupIndex = 1;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		
















































































































































































/*
 *
 *   obj3194: Event Touch Down
 *
 */

$("#obj3194").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3194_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3194_onTap is still running");
	return;
}
var obj3194_onTap_runningActionsCount = 0;
var obj3194_onTap_loopCount = 0;
obj3194_onTap_actionGroup0();
});


















/*
 *
 *   obj3207: Event Touch Down
 *
 */

$("#obj3207").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3207_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3207_onTap is still running");
	return;
}
var obj3207_onTap_runningActionsCount = 0;
var obj3207_onTap_loopCount = 0;
obj3207_onTap_actionGroup0();
});





































/*
 *
 *   obj3219: Event Touch Down
 *
 */

$("#obj3219").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3219_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3219_onTap is still running");
	return;
}
var obj3219_onTap_runningActionsCount = 0;
var obj3219_onTap_loopCount = 0;
obj3219_onTap_actionGroup0();
});


















/*
 *
 *   obj3213: Event Touch Down
 *
 */

$("#obj3213").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3213_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3213_onTap is still running");
	return;
}
var obj3213_onTap_runningActionsCount = 0;
var obj3213_onTap_loopCount = 0;
obj3213_onTap_actionGroup0();
});


















/*
 *
 *   obj3201: Event Touch Down
 *
 */

$("#obj3201").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3201_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3201_onTap is still running");
	return;
}
var obj3201_onTap_runningActionsCount = 0;
var obj3201_onTap_loopCount = 0;
obj3201_onTap_actionGroup0();
});


















/*
 *
 *   obj3232: Event Touch Down
 *
 */

$("#obj3232").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3232_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3232_onTap is still running");
	return;
}
var obj3232_onTap_runningActionsCount = 0;
var obj3232_onTap_loopCount = 0;
obj3232_onTap_actionGroup0();
});


















/*
 *
 *   obj3228: Event Touch Down
 *
 */

$("#obj3228").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3228_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3228_onTap is still running");
	return;
}
var obj3228_onTap_runningActionsCount = 0;
var obj3228_onTap_loopCount = 0;
obj3228_onTap_actionGroup0();
});


















/*
 *
 *   obj3198: Event Touch Down
 *
 */

$("#obj3198").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3198_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3198_onTap is still running");
	return;
}
var obj3198_onTap_runningActionsCount = 0;
var obj3198_onTap_loopCount = 0;
obj3198_onTap_actionGroup0();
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
	
$("#obj2980").trigger('SCEventShow');
$("#obj2105").trigger('SCEventShow');
$("#obj2107").trigger('SCEventShow');
$("#obj3650").trigger('SCEventShow');
$("#obj2109").trigger('SCEventShow');
$("#obj2111").trigger('SCEventShow');
$("#obj3235").trigger('SCEventShow');
$("#obj3194").trigger('SCEventShow');
$("#obj3207").trigger('SCEventShow');
$("#obj3225").trigger('SCEventShow');
$("#obj3219").trigger('SCEventShow');
$("#obj3232").trigger('SCEventShow');
$("#obj3228").trigger('SCEventShow');
$("#obj3198").trigger('SCEventShow');
	

});