pubcoder.projectID = pubcoder.projectID || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.id = pubcoder.project.id || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.title = pubcoder.project.title || "Momo and the Leopards";
pubcoder.page.id = pubcoder.page.id || 1976;
pubcoder.page.title = pubcoder.page.title || "Page 3";
pubcoder.page.number = pubcoder.page.number || 4;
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
var obj2068_onTap_activeActionGroupIndex = -1;
var obj2068_onTap_runningActionsCount = 0;
var obj2068_onTap_loopCount = 0;
var obj3108_onTap_activeActionGroupIndex = -1;
var obj3108_onTap_runningActionsCount = 0;
var obj3108_onTap_loopCount = 0;
var obj3121_onTap_activeActionGroupIndex = -1;
var obj3121_onTap_runningActionsCount = 0;
var obj3121_onTap_loopCount = 0;
var obj3133_onTap_activeActionGroupIndex = -1;
var obj3133_onTap_runningActionsCount = 0;
var obj3133_onTap_loopCount = 0;
var obj3127_onTap_activeActionGroupIndex = -1;
var obj3127_onTap_runningActionsCount = 0;
var obj3127_onTap_loopCount = 0;
var obj3115_onTap_activeActionGroupIndex = -1;
var obj3115_onTap_runningActionsCount = 0;
var obj3115_onTap_loopCount = 0;
var obj3146_onTap_activeActionGroupIndex = -1;
var obj3146_onTap_runningActionsCount = 0;
var obj3146_onTap_loopCount = 0;
var obj3142_onTap_activeActionGroupIndex = -1;
var obj3142_onTap_runningActionsCount = 0;
var obj3142_onTap_loopCount = 0;
var obj3112_onTap_activeActionGroupIndex = -1;
var obj3112_onTap_runningActionsCount = 0;
var obj3112_onTap_loopCount = 0;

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
		
obj2068_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2068_onTap_activeActionGroupIndex = -1;
		$("#obj2068").trigger("obj2068_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2068) {
				console.warn("de-queueing event obj2068." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2068").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2068_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_4449();
function goToPage_4449() {
	window.obj2068_onTap_runningActionsCount = obj2068_onTap_runningActionsCount + 1;

	$("#anchor35")[0].click();
	window.obj2068_onTap_runningActionsCount = window.obj2068_onTap_runningActionsCount - 1;

if (window.obj2068_onTap_runningActionsCount < 0) {
	window.obj2068_onTap_runningActionsCount = 0;
} else if (window.obj2068_onTap_runningActionsCount == 0) {
	obj2068_onTap_actionGroup1();
}
}













































};
obj2068_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2068_onTap_activeActionGroupIndex = -1;
		$("#obj2068").trigger("obj2068_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2068) {
				console.warn("de-queueing event obj2068." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2068").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2068_onTap_activeActionGroupIndex = 1;
	














































};
obj3108_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3108_onTap_activeActionGroupIndex = -1;
		$("#obj3108").trigger("obj3108_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3108) {
				console.warn("de-queueing event obj3108." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3108").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3108_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3111();
function goToPage_3111() {
	window.obj3108_onTap_runningActionsCount = obj3108_onTap_runningActionsCount + 1;

	$("#anchor37")[0].click();
	window.obj3108_onTap_runningActionsCount = window.obj3108_onTap_runningActionsCount - 1;

if (window.obj3108_onTap_runningActionsCount < 0) {
	window.obj3108_onTap_runningActionsCount = 0;
} else if (window.obj3108_onTap_runningActionsCount == 0) {
	obj3108_onTap_actionGroup1();
}
}













































};
obj3108_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3108_onTap_activeActionGroupIndex = -1;
		$("#obj3108").trigger("obj3108_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3108) {
				console.warn("de-queueing event obj3108." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3108").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3108_onTap_activeActionGroupIndex = 1;
	














































};
obj3121_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3121_onTap_activeActionGroupIndex = -1;
		$("#obj3121").trigger("obj3121_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3121) {
				console.warn("de-queueing event obj3121." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3121").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3121_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3121 
hide_3123();
function hide_3123() {
	var selector = "#obj3121";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3121_onTap_runningActionsCount = obj3121_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3121_onTap_runningActionsCount = window.obj3121_onTap_runningActionsCount - 1;

if (window.obj3121_onTap_runningActionsCount < 0) {
	window.obj3121_onTap_runningActionsCount = 0;
} else if (window.obj3121_onTap_runningActionsCount == 0) {
	obj3121_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3123(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3121_onTap_runningActionsCount = window.obj3121_onTap_runningActionsCount - 1;

if (window.obj3121_onTap_runningActionsCount < 0) {
	window.obj3121_onTap_runningActionsCount = 0;
} else if (window.obj3121_onTap_runningActionsCount == 0) {
	obj3121_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3121_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3121_onTap_activeActionGroupIndex = -1;
		$("#obj3121").trigger("obj3121_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3121) {
				console.warn("de-queueing event obj3121." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3121").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3121_onTap_activeActionGroupIndex = 1;
	


//	action: show 
//	selector: #obj3115
(function(){
	window.obj3121_onTap_runningActionsCount = obj3121_onTap_runningActionsCount + 1;


	var selector = "#obj3115";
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
					window.obj3121_onTap_runningActionsCount = window.obj3121_onTap_runningActionsCount - 1;

if (window.obj3121_onTap_runningActionsCount < 0) {
	window.obj3121_onTap_runningActionsCount = 0;
} else if (window.obj3121_onTap_runningActionsCount == 0) {
	obj3121_onTap_actionGroup2();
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
				window.obj3121_onTap_runningActionsCount = window.obj3121_onTap_runningActionsCount - 1;

if (window.obj3121_onTap_runningActionsCount < 0) {
	window.obj3121_onTap_runningActionsCount = 0;
} else if (window.obj3121_onTap_runningActionsCount == 0) {
	obj3121_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3121_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3121_onTap_activeActionGroupIndex = -1;
		$("#obj3121").trigger("obj3121_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3121) {
				console.warn("de-queueing event obj3121." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3121").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3121_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj2068 
hide_3125();
function hide_3125() {
	var selector = "#obj2068";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3121_onTap_runningActionsCount = obj3121_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3121_onTap_runningActionsCount = window.obj3121_onTap_runningActionsCount - 1;

if (window.obj3121_onTap_runningActionsCount < 0) {
	window.obj3121_onTap_runningActionsCount = 0;
} else if (window.obj3121_onTap_runningActionsCount == 0) {
	obj3121_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3125(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3121_onTap_runningActionsCount = window.obj3121_onTap_runningActionsCount - 1;

if (window.obj3121_onTap_runningActionsCount < 0) {
	window.obj3121_onTap_runningActionsCount = 0;
} else if (window.obj3121_onTap_runningActionsCount == 0) {
	obj3121_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3121_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3121_onTap_activeActionGroupIndex = -1;
		$("#obj3121").trigger("obj3121_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3121) {
				console.warn("de-queueing event obj3121." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3121").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3121_onTap_activeActionGroupIndex = 3;
	


//	action: show 
//	selector: #obj3628
(function(){
	window.obj3121_onTap_runningActionsCount = obj3121_onTap_runningActionsCount + 1;


	var selector = "#obj3628";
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
					window.obj3121_onTap_runningActionsCount = window.obj3121_onTap_runningActionsCount - 1;

if (window.obj3121_onTap_runningActionsCount < 0) {
	window.obj3121_onTap_runningActionsCount = 0;
} else if (window.obj3121_onTap_runningActionsCount == 0) {
	obj3121_onTap_actionGroup4();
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
				window.obj3121_onTap_runningActionsCount = window.obj3121_onTap_runningActionsCount - 1;

if (window.obj3121_onTap_runningActionsCount < 0) {
	window.obj3121_onTap_runningActionsCount = 0;
} else if (window.obj3121_onTap_runningActionsCount == 0) {
	obj3121_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3121_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3121_onTap_activeActionGroupIndex = -1;
		$("#obj3121").trigger("obj3121_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3121) {
				console.warn("de-queueing event obj3121." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3121").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3121_onTap_activeActionGroupIndex = 4;
	














































};
obj3133_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3133_onTap_activeActionGroupIndex = -1;
		$("#obj3133").trigger("obj3133_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3133) {
				console.warn("de-queueing event obj3133." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3133").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3133_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj3636
(function(){
	window.obj3133_onTap_runningActionsCount = obj3133_onTap_runningActionsCount + 1;


	var selector = "#obj3636";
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
					window.obj3133_onTap_runningActionsCount = window.obj3133_onTap_runningActionsCount - 1;

if (window.obj3133_onTap_runningActionsCount < 0) {
	window.obj3133_onTap_runningActionsCount = 0;
} else if (window.obj3133_onTap_runningActionsCount == 0) {
	obj3133_onTap_actionGroup1();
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
				window.obj3133_onTap_runningActionsCount = window.obj3133_onTap_runningActionsCount - 1;

if (window.obj3133_onTap_runningActionsCount < 0) {
	window.obj3133_onTap_runningActionsCount = 0;
} else if (window.obj3133_onTap_runningActionsCount == 0) {
	obj3133_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3133_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3133_onTap_activeActionGroupIndex = -1;
		$("#obj3133").trigger("obj3133_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3133) {
				console.warn("de-queueing event obj3133." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3133").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3133_onTap_activeActionGroupIndex = 1;
	







//	action: playMovie
//	target: obj3636 
playMovie_3136();
function playMovie_3136() {
	window.obj3133_onTap_runningActionsCount = obj3133_onTap_runningActionsCount + 1;

	var myVideo = $("#obj3636")[0];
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
		    window.obj3133_onTap_runningActionsCount = window.obj3133_onTap_runningActionsCount - 1;

if (window.obj3133_onTap_runningActionsCount < 0) {
	window.obj3133_onTap_runningActionsCount = 0;
} else if (window.obj3133_onTap_runningActionsCount == 0) {
	obj3133_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj3133_onTap_runningActionsCount = window.obj3133_onTap_runningActionsCount - 1;

if (window.obj3133_onTap_runningActionsCount < 0) {
	window.obj3133_onTap_runningActionsCount = 0;
} else if (window.obj3133_onTap_runningActionsCount == 0) {
	obj3133_onTap_actionGroup2();
}
	}
}






































};
obj3133_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3133_onTap_activeActionGroupIndex = -1;
		$("#obj3133").trigger("obj3133_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3133) {
				console.warn("de-queueing event obj3133." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3133").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3133_onTap_activeActionGroupIndex = 2;
	


//	action: show 
//	selector: #obj3127
(function(){
	window.obj3133_onTap_runningActionsCount = obj3133_onTap_runningActionsCount + 1;


	var selector = "#obj3127";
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
					window.obj3133_onTap_runningActionsCount = window.obj3133_onTap_runningActionsCount - 1;

if (window.obj3133_onTap_runningActionsCount < 0) {
	window.obj3133_onTap_runningActionsCount = 0;
} else if (window.obj3133_onTap_runningActionsCount == 0) {
	obj3133_onTap_actionGroup3();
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
				window.obj3133_onTap_runningActionsCount = window.obj3133_onTap_runningActionsCount - 1;

if (window.obj3133_onTap_runningActionsCount < 0) {
	window.obj3133_onTap_runningActionsCount = 0;
} else if (window.obj3133_onTap_runningActionsCount == 0) {
	obj3133_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3133_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3133_onTap_activeActionGroupIndex = -1;
		$("#obj3133").trigger("obj3133_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3133) {
				console.warn("de-queueing event obj3133." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3133").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3133_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj3133 
hide_3138();
function hide_3138() {
	var selector = "#obj3133";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3133_onTap_runningActionsCount = obj3133_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3133_onTap_runningActionsCount = window.obj3133_onTap_runningActionsCount - 1;

if (window.obj3133_onTap_runningActionsCount < 0) {
	window.obj3133_onTap_runningActionsCount = 0;
} else if (window.obj3133_onTap_runningActionsCount == 0) {
	obj3133_onTap_actionGroup4();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3138(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3133_onTap_runningActionsCount = window.obj3133_onTap_runningActionsCount - 1;

if (window.obj3133_onTap_runningActionsCount < 0) {
	window.obj3133_onTap_runningActionsCount = 0;
} else if (window.obj3133_onTap_runningActionsCount == 0) {
	obj3133_onTap_actionGroup4();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3133_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3133_onTap_activeActionGroupIndex = -1;
		$("#obj3133").trigger("obj3133_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3133) {
				console.warn("de-queueing event obj3133." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3133").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3133_onTap_activeActionGroupIndex = 4;
	














































};
obj3127_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3127_onTap_activeActionGroupIndex = -1;
		$("#obj3127").trigger("obj3127_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3127) {
				console.warn("de-queueing event obj3127." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3127").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3127_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj3133
(function(){
	window.obj3127_onTap_runningActionsCount = obj3127_onTap_runningActionsCount + 1;


	var selector = "#obj3133";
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
					window.obj3127_onTap_runningActionsCount = window.obj3127_onTap_runningActionsCount - 1;

if (window.obj3127_onTap_runningActionsCount < 0) {
	window.obj3127_onTap_runningActionsCount = 0;
} else if (window.obj3127_onTap_runningActionsCount == 0) {
	obj3127_onTap_actionGroup1();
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
				window.obj3127_onTap_runningActionsCount = window.obj3127_onTap_runningActionsCount - 1;

if (window.obj3127_onTap_runningActionsCount < 0) {
	window.obj3127_onTap_runningActionsCount = 0;
} else if (window.obj3127_onTap_runningActionsCount == 0) {
	obj3127_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3127_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3127_onTap_activeActionGroupIndex = -1;
		$("#obj3127").trigger("obj3127_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3127) {
				console.warn("de-queueing event obj3127." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3127").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3127_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj3127 
hide_3130();
function hide_3130() {
	var selector = "#obj3127";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3127_onTap_runningActionsCount = obj3127_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3127_onTap_runningActionsCount = window.obj3127_onTap_runningActionsCount - 1;

if (window.obj3127_onTap_runningActionsCount < 0) {
	window.obj3127_onTap_runningActionsCount = 0;
} else if (window.obj3127_onTap_runningActionsCount == 0) {
	obj3127_onTap_actionGroup2();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3130(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3127_onTap_runningActionsCount = window.obj3127_onTap_runningActionsCount - 1;

if (window.obj3127_onTap_runningActionsCount < 0) {
	window.obj3127_onTap_runningActionsCount = 0;
} else if (window.obj3127_onTap_runningActionsCount == 0) {
	obj3127_onTap_actionGroup2();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3127_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3127_onTap_activeActionGroupIndex = -1;
		$("#obj3127").trigger("obj3127_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3127) {
				console.warn("de-queueing event obj3127." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3127").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3127_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj3636 
hide_3131();
function hide_3131() {
	var selector = "#obj3636";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3127_onTap_runningActionsCount = obj3127_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3127_onTap_runningActionsCount = window.obj3127_onTap_runningActionsCount - 1;

if (window.obj3127_onTap_runningActionsCount < 0) {
	window.obj3127_onTap_runningActionsCount = 0;
} else if (window.obj3127_onTap_runningActionsCount == 0) {
	obj3127_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3131(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3127_onTap_runningActionsCount = window.obj3127_onTap_runningActionsCount - 1;

if (window.obj3127_onTap_runningActionsCount < 0) {
	window.obj3127_onTap_runningActionsCount = 0;
} else if (window.obj3127_onTap_runningActionsCount == 0) {
	obj3127_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}







//	action: stopMovie 
//	target: obj3636 
stopMovie_3132();
function stopMovie_3132() {
	window.obj3127_onTap_runningActionsCount = obj3127_onTap_runningActionsCount + 1;

	var myVideo = $("#obj3636")[0];
	myVideo.pause();
	window.obj3127_onTap_runningActionsCount = window.obj3127_onTap_runningActionsCount - 1;

if (window.obj3127_onTap_runningActionsCount < 0) {
	window.obj3127_onTap_runningActionsCount = 0;
} else if (window.obj3127_onTap_runningActionsCount == 0) {
	obj3127_onTap_actionGroup3();
}
}




































};
obj3127_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3127_onTap_activeActionGroupIndex = -1;
		$("#obj3127").trigger("obj3127_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3127) {
				console.warn("de-queueing event obj3127." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3127").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3127_onTap_activeActionGroupIndex = 3;
	














































};
obj3115_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3115_onTap_activeActionGroupIndex = -1;
		$("#obj3115").trigger("obj3115_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3115) {
				console.warn("de-queueing event obj3115." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3115").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3115_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3115 
hide_3117();
function hide_3117() {
	var selector = "#obj3115";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3115_onTap_runningActionsCount = obj3115_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3115_onTap_runningActionsCount = window.obj3115_onTap_runningActionsCount - 1;

if (window.obj3115_onTap_runningActionsCount < 0) {
	window.obj3115_onTap_runningActionsCount = 0;
} else if (window.obj3115_onTap_runningActionsCount == 0) {
	obj3115_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3117(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3115_onTap_runningActionsCount = window.obj3115_onTap_runningActionsCount - 1;

if (window.obj3115_onTap_runningActionsCount < 0) {
	window.obj3115_onTap_runningActionsCount = 0;
} else if (window.obj3115_onTap_runningActionsCount == 0) {
	obj3115_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: hide
//	selector: obj#obj3628 
hide_3119();
function hide_3119() {
	var selector = "#obj3628";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3115_onTap_runningActionsCount = obj3115_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3115_onTap_runningActionsCount = window.obj3115_onTap_runningActionsCount - 1;

if (window.obj3115_onTap_runningActionsCount < 0) {
	window.obj3115_onTap_runningActionsCount = 0;
} else if (window.obj3115_onTap_runningActionsCount == 0) {
	obj3115_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3119(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3115_onTap_runningActionsCount = window.obj3115_onTap_runningActionsCount - 1;

if (window.obj3115_onTap_runningActionsCount < 0) {
	window.obj3115_onTap_runningActionsCount = 0;
} else if (window.obj3115_onTap_runningActionsCount == 0) {
	obj3115_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: show 
//	selector: #obj3121
(function(){
	window.obj3115_onTap_runningActionsCount = obj3115_onTap_runningActionsCount + 1;


	var selector = "#obj3121";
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
					window.obj3115_onTap_runningActionsCount = window.obj3115_onTap_runningActionsCount - 1;

if (window.obj3115_onTap_runningActionsCount < 0) {
	window.obj3115_onTap_runningActionsCount = 0;
} else if (window.obj3115_onTap_runningActionsCount == 0) {
	obj3115_onTap_actionGroup1();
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
				window.obj3115_onTap_runningActionsCount = window.obj3115_onTap_runningActionsCount - 1;

if (window.obj3115_onTap_runningActionsCount < 0) {
	window.obj3115_onTap_runningActionsCount = 0;
} else if (window.obj3115_onTap_runningActionsCount == 0) {
	obj3115_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3115_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3115_onTap_activeActionGroupIndex = -1;
		$("#obj3115").trigger("obj3115_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3115) {
				console.warn("de-queueing event obj3115." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3115").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3115_onTap_activeActionGroupIndex = 1;
	


//	action: show 
//	selector: #obj2068
(function(){
	window.obj3115_onTap_runningActionsCount = obj3115_onTap_runningActionsCount + 1;


	var selector = "#obj2068";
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
					window.obj3115_onTap_runningActionsCount = window.obj3115_onTap_runningActionsCount - 1;

if (window.obj3115_onTap_runningActionsCount < 0) {
	window.obj3115_onTap_runningActionsCount = 0;
} else if (window.obj3115_onTap_runningActionsCount == 0) {
	obj3115_onTap_actionGroup2();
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
				window.obj3115_onTap_runningActionsCount = window.obj3115_onTap_runningActionsCount - 1;

if (window.obj3115_onTap_runningActionsCount < 0) {
	window.obj3115_onTap_runningActionsCount = 0;
} else if (window.obj3115_onTap_runningActionsCount == 0) {
	obj3115_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3115_onTap_actionGroup2 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3115_onTap_activeActionGroupIndex = -1;
		$("#obj3115").trigger("obj3115_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3115) {
				console.warn("de-queueing event obj3115." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3115").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3115_onTap_activeActionGroupIndex = 2;
	














































};
obj3146_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3146_onTap_activeActionGroupIndex = -1;
		$("#obj3146").trigger("obj3146_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3146) {
				console.warn("de-queueing event obj3146." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3146").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3146_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3148();
function goToPage_3148() {
	window.obj3146_onTap_runningActionsCount = obj3146_onTap_runningActionsCount + 1;

	$("#anchor38")[0].click();
	window.obj3146_onTap_runningActionsCount = window.obj3146_onTap_runningActionsCount - 1;

if (window.obj3146_onTap_runningActionsCount < 0) {
	window.obj3146_onTap_runningActionsCount = 0;
} else if (window.obj3146_onTap_runningActionsCount == 0) {
	obj3146_onTap_actionGroup1();
}
}













































};
obj3146_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3146_onTap_activeActionGroupIndex = -1;
		$("#obj3146").trigger("obj3146_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3146) {
				console.warn("de-queueing event obj3146." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3146").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3146_onTap_activeActionGroupIndex = 1;
	














































};
obj3142_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3142_onTap_activeActionGroupIndex = -1;
		$("#obj3142").trigger("obj3142_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3142) {
				console.warn("de-queueing event obj3142." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3142").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3142_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3145();
function goToPage_3145() {
	window.obj3142_onTap_runningActionsCount = obj3142_onTap_runningActionsCount + 1;

	$("#anchor39")[0].click();
	window.obj3142_onTap_runningActionsCount = window.obj3142_onTap_runningActionsCount - 1;

if (window.obj3142_onTap_runningActionsCount < 0) {
	window.obj3142_onTap_runningActionsCount = 0;
} else if (window.obj3142_onTap_runningActionsCount == 0) {
	obj3142_onTap_actionGroup1();
}
}













































};
obj3142_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3142_onTap_activeActionGroupIndex = -1;
		$("#obj3142").trigger("obj3142_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3142) {
				console.warn("de-queueing event obj3142." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3142").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3142_onTap_activeActionGroupIndex = 1;
	














































};
obj3112_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3112_onTap_activeActionGroupIndex = -1;
		$("#obj3112").trigger("obj3112_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3112) {
				console.warn("de-queueing event obj3112." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3112").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3112_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3114();
function goToPage_3114() {
	window.obj3112_onTap_runningActionsCount = obj3112_onTap_runningActionsCount + 1;

	$("#anchor40")[0].click();
	window.obj3112_onTap_runningActionsCount = window.obj3112_onTap_runningActionsCount - 1;

if (window.obj3112_onTap_runningActionsCount < 0) {
	window.obj3112_onTap_runningActionsCount = 0;
} else if (window.obj3112_onTap_runningActionsCount == 0) {
	obj3112_onTap_actionGroup1();
}
}













































};
obj3112_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3112_onTap_activeActionGroupIndex = -1;
		$("#obj3112").trigger("obj3112_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3112) {
				console.warn("de-queueing event obj3112." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3112").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3112_onTap_activeActionGroupIndex = 1;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		






























































/*
 *
 *   obj2068: Event Touch Down
 *
 */

$("#obj2068").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj2068_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2068_onTap is still running");
	return;
}
var obj2068_onTap_runningActionsCount = 0;
var obj2068_onTap_loopCount = 0;
obj2068_onTap_actionGroup0();
});

















































































































/*
 *
 *   obj3108: Event Touch Down
 *
 */

$("#obj3108").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3108_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3108_onTap is still running");
	return;
}
var obj3108_onTap_runningActionsCount = 0;
var obj3108_onTap_loopCount = 0;
obj3108_onTap_actionGroup0();
});


















/*
 *
 *   obj3121: Event Touch Down
 *
 */

$("#obj3121").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3121_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3121_onTap is still running");
	return;
}
var obj3121_onTap_runningActionsCount = 0;
var obj3121_onTap_loopCount = 0;
obj3121_onTap_actionGroup0();
});





































/*
 *
 *   obj3133: Event Touch Down
 *
 */

$("#obj3133").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3133_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3133_onTap is still running");
	return;
}
var obj3133_onTap_runningActionsCount = 0;
var obj3133_onTap_loopCount = 0;
obj3133_onTap_actionGroup0();
});


















/*
 *
 *   obj3127: Event Touch Down
 *
 */

$("#obj3127").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3127_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3127_onTap is still running");
	return;
}
var obj3127_onTap_runningActionsCount = 0;
var obj3127_onTap_loopCount = 0;
obj3127_onTap_actionGroup0();
});


















/*
 *
 *   obj3115: Event Touch Down
 *
 */

$("#obj3115").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3115_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3115_onTap is still running");
	return;
}
var obj3115_onTap_runningActionsCount = 0;
var obj3115_onTap_loopCount = 0;
obj3115_onTap_actionGroup0();
});


















/*
 *
 *   obj3146: Event Touch Down
 *
 */

$("#obj3146").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3146_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3146_onTap is still running");
	return;
}
var obj3146_onTap_runningActionsCount = 0;
var obj3146_onTap_loopCount = 0;
obj3146_onTap_actionGroup0();
});


















/*
 *
 *   obj3142: Event Touch Down
 *
 */

$("#obj3142").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3142_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3142_onTap is still running");
	return;
}
var obj3142_onTap_runningActionsCount = 0;
var obj3142_onTap_loopCount = 0;
obj3142_onTap_actionGroup0();
});


















/*
 *
 *   obj3112: Event Touch Down
 *
 */

$("#obj3112").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3112_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3112_onTap is still running");
	return;
}
var obj3112_onTap_runningActionsCount = 0;
var obj3112_onTap_loopCount = 0;
obj3112_onTap_actionGroup0();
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
	
$("#obj2974").trigger('SCEventShow');
$("#obj2011").trigger('SCEventShow');
$("#obj2013").trigger('SCEventShow');
$("#obj2068").trigger('SCEventShow');
$("#obj2015").trigger('SCEventShow');
$("#obj2017").trigger('SCEventShow');
$("#obj3149").trigger('SCEventShow');
$("#obj3108").trigger('SCEventShow');
$("#obj3121").trigger('SCEventShow');
$("#obj3139").trigger('SCEventShow');
$("#obj3133").trigger('SCEventShow');
$("#obj3146").trigger('SCEventShow');
$("#obj3142").trigger('SCEventShow');
$("#obj3112").trigger('SCEventShow');
	

});