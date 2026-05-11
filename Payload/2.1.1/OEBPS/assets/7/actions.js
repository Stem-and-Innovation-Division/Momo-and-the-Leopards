pubcoder.projectID = pubcoder.projectID || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.id = pubcoder.project.id || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.title = pubcoder.project.title || "Momo and the Leopards";
pubcoder.page.id = pubcoder.page.id || 2117;
pubcoder.page.title = pubcoder.page.title || "Page 6";
pubcoder.page.number = pubcoder.page.number || 7;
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
var obj3237_onTap_activeActionGroupIndex = -1;
var obj3237_onTap_runningActionsCount = 0;
var obj3237_onTap_loopCount = 0;
var obj3250_onTap_activeActionGroupIndex = -1;
var obj3250_onTap_runningActionsCount = 0;
var obj3250_onTap_loopCount = 0;
var obj3262_onTap_activeActionGroupIndex = -1;
var obj3262_onTap_runningActionsCount = 0;
var obj3262_onTap_loopCount = 0;
var obj3256_onTap_activeActionGroupIndex = -1;
var obj3256_onTap_runningActionsCount = 0;
var obj3256_onTap_loopCount = 0;
var obj3244_onTap_activeActionGroupIndex = -1;
var obj3244_onTap_runningActionsCount = 0;
var obj3244_onTap_loopCount = 0;
var obj3275_onTap_activeActionGroupIndex = -1;
var obj3275_onTap_runningActionsCount = 0;
var obj3275_onTap_loopCount = 0;
var obj3271_onTap_activeActionGroupIndex = -1;
var obj3271_onTap_runningActionsCount = 0;
var obj3271_onTap_loopCount = 0;
var obj3241_onTap_activeActionGroupIndex = -1;
var obj3241_onTap_runningActionsCount = 0;
var obj3241_onTap_loopCount = 0;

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
		
obj3237_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3237_onTap_activeActionGroupIndex = -1;
		$("#obj3237").trigger("obj3237_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3237) {
				console.warn("de-queueing event obj3237." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3237").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3237_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3240();
function goToPage_3240() {
	window.obj3237_onTap_runningActionsCount = obj3237_onTap_runningActionsCount + 1;

	$("#anchor59")[0].click();
	window.obj3237_onTap_runningActionsCount = window.obj3237_onTap_runningActionsCount - 1;

if (window.obj3237_onTap_runningActionsCount < 0) {
	window.obj3237_onTap_runningActionsCount = 0;
} else if (window.obj3237_onTap_runningActionsCount == 0) {
	obj3237_onTap_actionGroup1();
}
}













































};
obj3237_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3237_onTap_activeActionGroupIndex = -1;
		$("#obj3237").trigger("obj3237_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3237) {
				console.warn("de-queueing event obj3237." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3237").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3237_onTap_activeActionGroupIndex = 1;
	














































};
obj3250_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3250_onTap_activeActionGroupIndex = -1;
		$("#obj3250").trigger("obj3250_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3250) {
				console.warn("de-queueing event obj3250." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3250").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3250_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3250 
hide_3252();
function hide_3252() {
	var selector = "#obj3250";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3250_onTap_runningActionsCount = obj3250_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3250_onTap_runningActionsCount = window.obj3250_onTap_runningActionsCount - 1;

if (window.obj3250_onTap_runningActionsCount < 0) {
	window.obj3250_onTap_runningActionsCount = 0;
} else if (window.obj3250_onTap_runningActionsCount == 0) {
	obj3250_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3252(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3250_onTap_runningActionsCount = window.obj3250_onTap_runningActionsCount - 1;

if (window.obj3250_onTap_runningActionsCount < 0) {
	window.obj3250_onTap_runningActionsCount = 0;
} else if (window.obj3250_onTap_runningActionsCount == 0) {
	obj3250_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3250_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3250_onTap_activeActionGroupIndex = -1;
		$("#obj3250").trigger("obj3250_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3250) {
				console.warn("de-queueing event obj3250." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3250").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3250_onTap_activeActionGroupIndex = 1;
	


//	action: show 
//	selector: #obj3244
(function(){
	window.obj3250_onTap_runningActionsCount = obj3250_onTap_runningActionsCount + 1;


	var selector = "#obj3244";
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
					window.obj3250_onTap_runningActionsCount = window.obj3250_onTap_runningActionsCount - 1;

if (window.obj3250_onTap_runningActionsCount < 0) {
	window.obj3250_onTap_runningActionsCount = 0;
} else if (window.obj3250_onTap_runningActionsCount == 0) {
	obj3250_onTap_actionGroup2();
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
				window.obj3250_onTap_runningActionsCount = window.obj3250_onTap_runningActionsCount - 1;

if (window.obj3250_onTap_runningActionsCount < 0) {
	window.obj3250_onTap_runningActionsCount = 0;
} else if (window.obj3250_onTap_runningActionsCount == 0) {
	obj3250_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3250_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3250_onTap_activeActionGroupIndex = -1;
		$("#obj3250").trigger("obj3250_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3250) {
				console.warn("de-queueing event obj3250." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3250").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3250_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj3652 
hide_3254();
function hide_3254() {
	var selector = "#obj3652";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3250_onTap_runningActionsCount = obj3250_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3250_onTap_runningActionsCount = window.obj3250_onTap_runningActionsCount - 1;

if (window.obj3250_onTap_runningActionsCount < 0) {
	window.obj3250_onTap_runningActionsCount = 0;
} else if (window.obj3250_onTap_runningActionsCount == 0) {
	obj3250_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3254(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3250_onTap_runningActionsCount = window.obj3250_onTap_runningActionsCount - 1;

if (window.obj3250_onTap_runningActionsCount < 0) {
	window.obj3250_onTap_runningActionsCount = 0;
} else if (window.obj3250_onTap_runningActionsCount == 0) {
	obj3250_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3250_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3250_onTap_activeActionGroupIndex = -1;
		$("#obj3250").trigger("obj3250_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3250) {
				console.warn("de-queueing event obj3250." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3250").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3250_onTap_activeActionGroupIndex = 3;
	


//	action: show 
//	selector: #obj3654
(function(){
	window.obj3250_onTap_runningActionsCount = obj3250_onTap_runningActionsCount + 1;


	var selector = "#obj3654";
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
					window.obj3250_onTap_runningActionsCount = window.obj3250_onTap_runningActionsCount - 1;

if (window.obj3250_onTap_runningActionsCount < 0) {
	window.obj3250_onTap_runningActionsCount = 0;
} else if (window.obj3250_onTap_runningActionsCount == 0) {
	obj3250_onTap_actionGroup4();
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
				window.obj3250_onTap_runningActionsCount = window.obj3250_onTap_runningActionsCount - 1;

if (window.obj3250_onTap_runningActionsCount < 0) {
	window.obj3250_onTap_runningActionsCount = 0;
} else if (window.obj3250_onTap_runningActionsCount == 0) {
	obj3250_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3250_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3250_onTap_activeActionGroupIndex = -1;
		$("#obj3250").trigger("obj3250_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3250) {
				console.warn("de-queueing event obj3250." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3250").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3250_onTap_activeActionGroupIndex = 4;
	














































};
obj3262_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3262_onTap_activeActionGroupIndex = -1;
		$("#obj3262").trigger("obj3262_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3262) {
				console.warn("de-queueing event obj3262." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3262").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3262_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj3675
(function(){
	window.obj3262_onTap_runningActionsCount = obj3262_onTap_runningActionsCount + 1;


	var selector = "#obj3675";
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
					window.obj3262_onTap_runningActionsCount = window.obj3262_onTap_runningActionsCount - 1;

if (window.obj3262_onTap_runningActionsCount < 0) {
	window.obj3262_onTap_runningActionsCount = 0;
} else if (window.obj3262_onTap_runningActionsCount == 0) {
	obj3262_onTap_actionGroup1();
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
				window.obj3262_onTap_runningActionsCount = window.obj3262_onTap_runningActionsCount - 1;

if (window.obj3262_onTap_runningActionsCount < 0) {
	window.obj3262_onTap_runningActionsCount = 0;
} else if (window.obj3262_onTap_runningActionsCount == 0) {
	obj3262_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3262_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3262_onTap_activeActionGroupIndex = -1;
		$("#obj3262").trigger("obj3262_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3262) {
				console.warn("de-queueing event obj3262." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3262").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3262_onTap_activeActionGroupIndex = 1;
	







//	action: playMovie
//	target: obj3675 
playMovie_3265();
function playMovie_3265() {
	window.obj3262_onTap_runningActionsCount = obj3262_onTap_runningActionsCount + 1;

	var myVideo = $("#obj3675")[0];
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
		    window.obj3262_onTap_runningActionsCount = window.obj3262_onTap_runningActionsCount - 1;

if (window.obj3262_onTap_runningActionsCount < 0) {
	window.obj3262_onTap_runningActionsCount = 0;
} else if (window.obj3262_onTap_runningActionsCount == 0) {
	obj3262_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj3262_onTap_runningActionsCount = window.obj3262_onTap_runningActionsCount - 1;

if (window.obj3262_onTap_runningActionsCount < 0) {
	window.obj3262_onTap_runningActionsCount = 0;
} else if (window.obj3262_onTap_runningActionsCount == 0) {
	obj3262_onTap_actionGroup2();
}
	}
}






































};
obj3262_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3262_onTap_activeActionGroupIndex = -1;
		$("#obj3262").trigger("obj3262_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3262) {
				console.warn("de-queueing event obj3262." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3262").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3262_onTap_activeActionGroupIndex = 2;
	


//	action: show 
//	selector: #obj3256
(function(){
	window.obj3262_onTap_runningActionsCount = obj3262_onTap_runningActionsCount + 1;


	var selector = "#obj3256";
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
					window.obj3262_onTap_runningActionsCount = window.obj3262_onTap_runningActionsCount - 1;

if (window.obj3262_onTap_runningActionsCount < 0) {
	window.obj3262_onTap_runningActionsCount = 0;
} else if (window.obj3262_onTap_runningActionsCount == 0) {
	obj3262_onTap_actionGroup3();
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
				window.obj3262_onTap_runningActionsCount = window.obj3262_onTap_runningActionsCount - 1;

if (window.obj3262_onTap_runningActionsCount < 0) {
	window.obj3262_onTap_runningActionsCount = 0;
} else if (window.obj3262_onTap_runningActionsCount == 0) {
	obj3262_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3262_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3262_onTap_activeActionGroupIndex = -1;
		$("#obj3262").trigger("obj3262_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3262) {
				console.warn("de-queueing event obj3262." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3262").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3262_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj3262 
hide_3267();
function hide_3267() {
	var selector = "#obj3262";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3262_onTap_runningActionsCount = obj3262_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3262_onTap_runningActionsCount = window.obj3262_onTap_runningActionsCount - 1;

if (window.obj3262_onTap_runningActionsCount < 0) {
	window.obj3262_onTap_runningActionsCount = 0;
} else if (window.obj3262_onTap_runningActionsCount == 0) {
	obj3262_onTap_actionGroup4();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3267(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3262_onTap_runningActionsCount = window.obj3262_onTap_runningActionsCount - 1;

if (window.obj3262_onTap_runningActionsCount < 0) {
	window.obj3262_onTap_runningActionsCount = 0;
} else if (window.obj3262_onTap_runningActionsCount == 0) {
	obj3262_onTap_actionGroup4();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3262_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3262_onTap_activeActionGroupIndex = -1;
		$("#obj3262").trigger("obj3262_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3262) {
				console.warn("de-queueing event obj3262." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3262").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3262_onTap_activeActionGroupIndex = 4;
	














































};
obj3256_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3256_onTap_activeActionGroupIndex = -1;
		$("#obj3256").trigger("obj3256_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3256) {
				console.warn("de-queueing event obj3256." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3256").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3256_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj3262
(function(){
	window.obj3256_onTap_runningActionsCount = obj3256_onTap_runningActionsCount + 1;


	var selector = "#obj3262";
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
					window.obj3256_onTap_runningActionsCount = window.obj3256_onTap_runningActionsCount - 1;

if (window.obj3256_onTap_runningActionsCount < 0) {
	window.obj3256_onTap_runningActionsCount = 0;
} else if (window.obj3256_onTap_runningActionsCount == 0) {
	obj3256_onTap_actionGroup1();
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
				window.obj3256_onTap_runningActionsCount = window.obj3256_onTap_runningActionsCount - 1;

if (window.obj3256_onTap_runningActionsCount < 0) {
	window.obj3256_onTap_runningActionsCount = 0;
} else if (window.obj3256_onTap_runningActionsCount == 0) {
	obj3256_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3256_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3256_onTap_activeActionGroupIndex = -1;
		$("#obj3256").trigger("obj3256_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3256) {
				console.warn("de-queueing event obj3256." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3256").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3256_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj3256 
hide_3259();
function hide_3259() {
	var selector = "#obj3256";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3256_onTap_runningActionsCount = obj3256_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3256_onTap_runningActionsCount = window.obj3256_onTap_runningActionsCount - 1;

if (window.obj3256_onTap_runningActionsCount < 0) {
	window.obj3256_onTap_runningActionsCount = 0;
} else if (window.obj3256_onTap_runningActionsCount == 0) {
	obj3256_onTap_actionGroup2();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3259(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3256_onTap_runningActionsCount = window.obj3256_onTap_runningActionsCount - 1;

if (window.obj3256_onTap_runningActionsCount < 0) {
	window.obj3256_onTap_runningActionsCount = 0;
} else if (window.obj3256_onTap_runningActionsCount == 0) {
	obj3256_onTap_actionGroup2();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3256_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3256_onTap_activeActionGroupIndex = -1;
		$("#obj3256").trigger("obj3256_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3256) {
				console.warn("de-queueing event obj3256." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3256").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3256_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj3675 
hide_3260();
function hide_3260() {
	var selector = "#obj3675";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3256_onTap_runningActionsCount = obj3256_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3256_onTap_runningActionsCount = window.obj3256_onTap_runningActionsCount - 1;

if (window.obj3256_onTap_runningActionsCount < 0) {
	window.obj3256_onTap_runningActionsCount = 0;
} else if (window.obj3256_onTap_runningActionsCount == 0) {
	obj3256_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3260(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3256_onTap_runningActionsCount = window.obj3256_onTap_runningActionsCount - 1;

if (window.obj3256_onTap_runningActionsCount < 0) {
	window.obj3256_onTap_runningActionsCount = 0;
} else if (window.obj3256_onTap_runningActionsCount == 0) {
	obj3256_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}







//	action: stopMovie 
//	target: obj3675 
stopMovie_3261();
function stopMovie_3261() {
	window.obj3256_onTap_runningActionsCount = obj3256_onTap_runningActionsCount + 1;

	var myVideo = $("#obj3675")[0];
	myVideo.pause();
	window.obj3256_onTap_runningActionsCount = window.obj3256_onTap_runningActionsCount - 1;

if (window.obj3256_onTap_runningActionsCount < 0) {
	window.obj3256_onTap_runningActionsCount = 0;
} else if (window.obj3256_onTap_runningActionsCount == 0) {
	obj3256_onTap_actionGroup3();
}
}




































};
obj3256_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3256_onTap_activeActionGroupIndex = -1;
		$("#obj3256").trigger("obj3256_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3256) {
				console.warn("de-queueing event obj3256." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3256").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3256_onTap_activeActionGroupIndex = 3;
	














































};
obj3244_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3244_onTap_activeActionGroupIndex = -1;
		$("#obj3244").trigger("obj3244_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3244) {
				console.warn("de-queueing event obj3244." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3244").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3244_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3244 
hide_3246();
function hide_3246() {
	var selector = "#obj3244";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3244_onTap_runningActionsCount = obj3244_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3244_onTap_runningActionsCount = window.obj3244_onTap_runningActionsCount - 1;

if (window.obj3244_onTap_runningActionsCount < 0) {
	window.obj3244_onTap_runningActionsCount = 0;
} else if (window.obj3244_onTap_runningActionsCount == 0) {
	obj3244_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3246(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3244_onTap_runningActionsCount = window.obj3244_onTap_runningActionsCount - 1;

if (window.obj3244_onTap_runningActionsCount < 0) {
	window.obj3244_onTap_runningActionsCount = 0;
} else if (window.obj3244_onTap_runningActionsCount == 0) {
	obj3244_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: hide
//	selector: obj#obj3654 
hide_3248();
function hide_3248() {
	var selector = "#obj3654";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3244_onTap_runningActionsCount = obj3244_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3244_onTap_runningActionsCount = window.obj3244_onTap_runningActionsCount - 1;

if (window.obj3244_onTap_runningActionsCount < 0) {
	window.obj3244_onTap_runningActionsCount = 0;
} else if (window.obj3244_onTap_runningActionsCount == 0) {
	obj3244_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3248(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3244_onTap_runningActionsCount = window.obj3244_onTap_runningActionsCount - 1;

if (window.obj3244_onTap_runningActionsCount < 0) {
	window.obj3244_onTap_runningActionsCount = 0;
} else if (window.obj3244_onTap_runningActionsCount == 0) {
	obj3244_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: show 
//	selector: #obj3250
(function(){
	window.obj3244_onTap_runningActionsCount = obj3244_onTap_runningActionsCount + 1;


	var selector = "#obj3250";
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
					window.obj3244_onTap_runningActionsCount = window.obj3244_onTap_runningActionsCount - 1;

if (window.obj3244_onTap_runningActionsCount < 0) {
	window.obj3244_onTap_runningActionsCount = 0;
} else if (window.obj3244_onTap_runningActionsCount == 0) {
	obj3244_onTap_actionGroup1();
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
				window.obj3244_onTap_runningActionsCount = window.obj3244_onTap_runningActionsCount - 1;

if (window.obj3244_onTap_runningActionsCount < 0) {
	window.obj3244_onTap_runningActionsCount = 0;
} else if (window.obj3244_onTap_runningActionsCount == 0) {
	obj3244_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3244_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3244_onTap_activeActionGroupIndex = -1;
		$("#obj3244").trigger("obj3244_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3244) {
				console.warn("de-queueing event obj3244." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3244").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3244_onTap_activeActionGroupIndex = 1;
	


//	action: show 
//	selector: #obj3652
(function(){
	window.obj3244_onTap_runningActionsCount = obj3244_onTap_runningActionsCount + 1;


	var selector = "#obj3652";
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
					window.obj3244_onTap_runningActionsCount = window.obj3244_onTap_runningActionsCount - 1;

if (window.obj3244_onTap_runningActionsCount < 0) {
	window.obj3244_onTap_runningActionsCount = 0;
} else if (window.obj3244_onTap_runningActionsCount == 0) {
	obj3244_onTap_actionGroup2();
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
				window.obj3244_onTap_runningActionsCount = window.obj3244_onTap_runningActionsCount - 1;

if (window.obj3244_onTap_runningActionsCount < 0) {
	window.obj3244_onTap_runningActionsCount = 0;
} else if (window.obj3244_onTap_runningActionsCount == 0) {
	obj3244_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3244_onTap_actionGroup2 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3244_onTap_activeActionGroupIndex = -1;
		$("#obj3244").trigger("obj3244_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3244) {
				console.warn("de-queueing event obj3244." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3244").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3244_onTap_activeActionGroupIndex = 2;
	














































};
obj3275_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3275_onTap_activeActionGroupIndex = -1;
		$("#obj3275").trigger("obj3275_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3275) {
				console.warn("de-queueing event obj3275." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3275").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3275_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3277();
function goToPage_3277() {
	window.obj3275_onTap_runningActionsCount = obj3275_onTap_runningActionsCount + 1;

	$("#anchor60")[0].click();
	window.obj3275_onTap_runningActionsCount = window.obj3275_onTap_runningActionsCount - 1;

if (window.obj3275_onTap_runningActionsCount < 0) {
	window.obj3275_onTap_runningActionsCount = 0;
} else if (window.obj3275_onTap_runningActionsCount == 0) {
	obj3275_onTap_actionGroup1();
}
}













































};
obj3275_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3275_onTap_activeActionGroupIndex = -1;
		$("#obj3275").trigger("obj3275_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3275) {
				console.warn("de-queueing event obj3275." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3275").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3275_onTap_activeActionGroupIndex = 1;
	














































};
obj3271_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3271_onTap_activeActionGroupIndex = -1;
		$("#obj3271").trigger("obj3271_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3271) {
				console.warn("de-queueing event obj3271." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3271").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3271_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3274();
function goToPage_3274() {
	window.obj3271_onTap_runningActionsCount = obj3271_onTap_runningActionsCount + 1;

	$("#anchor61")[0].click();
	window.obj3271_onTap_runningActionsCount = window.obj3271_onTap_runningActionsCount - 1;

if (window.obj3271_onTap_runningActionsCount < 0) {
	window.obj3271_onTap_runningActionsCount = 0;
} else if (window.obj3271_onTap_runningActionsCount == 0) {
	obj3271_onTap_actionGroup1();
}
}













































};
obj3271_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3271_onTap_activeActionGroupIndex = -1;
		$("#obj3271").trigger("obj3271_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3271) {
				console.warn("de-queueing event obj3271." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3271").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3271_onTap_activeActionGroupIndex = 1;
	














































};
obj3241_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3241_onTap_activeActionGroupIndex = -1;
		$("#obj3241").trigger("obj3241_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3241) {
				console.warn("de-queueing event obj3241." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3241").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3241_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3243();
function goToPage_3243() {
	window.obj3241_onTap_runningActionsCount = obj3241_onTap_runningActionsCount + 1;

	$("#anchor62")[0].click();
	window.obj3241_onTap_runningActionsCount = window.obj3241_onTap_runningActionsCount - 1;

if (window.obj3241_onTap_runningActionsCount < 0) {
	window.obj3241_onTap_runningActionsCount = 0;
} else if (window.obj3241_onTap_runningActionsCount == 0) {
	obj3241_onTap_actionGroup1();
}
}













































};
obj3241_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3241_onTap_activeActionGroupIndex = -1;
		$("#obj3241").trigger("obj3241_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3241) {
				console.warn("de-queueing event obj3241." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3241").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3241_onTap_activeActionGroupIndex = 1;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		
















































































































































































/*
 *
 *   obj3237: Event Touch Down
 *
 */

$("#obj3237").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3237_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3237_onTap is still running");
	return;
}
var obj3237_onTap_runningActionsCount = 0;
var obj3237_onTap_loopCount = 0;
obj3237_onTap_actionGroup0();
});


















/*
 *
 *   obj3250: Event Touch Down
 *
 */

$("#obj3250").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3250_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3250_onTap is still running");
	return;
}
var obj3250_onTap_runningActionsCount = 0;
var obj3250_onTap_loopCount = 0;
obj3250_onTap_actionGroup0();
});





































/*
 *
 *   obj3262: Event Touch Down
 *
 */

$("#obj3262").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3262_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3262_onTap is still running");
	return;
}
var obj3262_onTap_runningActionsCount = 0;
var obj3262_onTap_loopCount = 0;
obj3262_onTap_actionGroup0();
});


















/*
 *
 *   obj3256: Event Touch Down
 *
 */

$("#obj3256").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3256_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3256_onTap is still running");
	return;
}
var obj3256_onTap_runningActionsCount = 0;
var obj3256_onTap_loopCount = 0;
obj3256_onTap_actionGroup0();
});


















/*
 *
 *   obj3244: Event Touch Down
 *
 */

$("#obj3244").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3244_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3244_onTap is still running");
	return;
}
var obj3244_onTap_runningActionsCount = 0;
var obj3244_onTap_loopCount = 0;
obj3244_onTap_actionGroup0();
});


















/*
 *
 *   obj3275: Event Touch Down
 *
 */

$("#obj3275").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3275_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3275_onTap is still running");
	return;
}
var obj3275_onTap_runningActionsCount = 0;
var obj3275_onTap_loopCount = 0;
obj3275_onTap_actionGroup0();
});


















/*
 *
 *   obj3271: Event Touch Down
 *
 */

$("#obj3271").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3271_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3271_onTap is still running");
	return;
}
var obj3271_onTap_runningActionsCount = 0;
var obj3271_onTap_loopCount = 0;
obj3271_onTap_actionGroup0();
});


















/*
 *
 *   obj3241: Event Touch Down
 *
 */

$("#obj3241").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3241_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3241_onTap is still running");
	return;
}
var obj3241_onTap_runningActionsCount = 0;
var obj3241_onTap_loopCount = 0;
obj3241_onTap_actionGroup0();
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
	
$("#obj2986").trigger('SCEventShow');
$("#obj2152").trigger('SCEventShow');
$("#obj2154").trigger('SCEventShow');
$("#obj3652").trigger('SCEventShow');
$("#obj2156").trigger('SCEventShow');
$("#obj2158").trigger('SCEventShow');
$("#obj3278").trigger('SCEventShow');
$("#obj3237").trigger('SCEventShow');
$("#obj3250").trigger('SCEventShow');
$("#obj3268").trigger('SCEventShow');
$("#obj3262").trigger('SCEventShow');
$("#obj3275").trigger('SCEventShow');
$("#obj3271").trigger('SCEventShow');
$("#obj3241").trigger('SCEventShow');
	

});