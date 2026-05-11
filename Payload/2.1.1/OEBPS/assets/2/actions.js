pubcoder.projectID = pubcoder.projectID || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.id = pubcoder.project.id || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.title = pubcoder.project.title || "Momo and the Leopards";
pubcoder.page.id = pubcoder.page.id || 1355;
pubcoder.page.title = pubcoder.page.title || "Page 1";
pubcoder.page.number = pubcoder.page.number || 2;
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
var obj1974_onTap_activeActionGroupIndex = -1;
var obj1974_onTap_runningActionsCount = 0;
var obj1974_onTap_loopCount = 0;
var obj1387_onTap_activeActionGroupIndex = -1;
var obj1387_onTap_runningActionsCount = 0;
var obj1387_onTap_loopCount = 0;
var obj1380_onTap_activeActionGroupIndex = -1;
var obj1380_onTap_runningActionsCount = 0;
var obj1380_onTap_loopCount = 0;
var obj1368_onTap_activeActionGroupIndex = -1;
var obj1368_onTap_runningActionsCount = 0;
var obj1368_onTap_loopCount = 0;
var obj1374_onTap_activeActionGroupIndex = -1;
var obj1374_onTap_runningActionsCount = 0;
var obj1374_onTap_loopCount = 0;
var obj1382_onTap_activeActionGroupIndex = -1;
var obj1382_onTap_runningActionsCount = 0;
var obj1382_onTap_loopCount = 0;
var obj1361_onTap_activeActionGroupIndex = -1;
var obj1361_onTap_runningActionsCount = 0;
var obj1361_onTap_loopCount = 0;
var obj1363_onTap_activeActionGroupIndex = -1;
var obj1363_onTap_runningActionsCount = 0;
var obj1363_onTap_loopCount = 0;
var obj1384_onTap_activeActionGroupIndex = -1;
var obj1384_onTap_runningActionsCount = 0;
var obj1384_onTap_loopCount = 0;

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
		
obj1974_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1974_onTap_activeActionGroupIndex = -1;
		$("#obj1974").trigger("obj1974_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1974) {
				console.warn("de-queueing event obj1974." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1974").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1974_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_4247();
function goToPage_4247() {
	window.obj1974_onTap_runningActionsCount = obj1974_onTap_runningActionsCount + 1;

	$("#anchor19")[0].click();
	window.obj1974_onTap_runningActionsCount = window.obj1974_onTap_runningActionsCount - 1;

if (window.obj1974_onTap_runningActionsCount < 0) {
	window.obj1974_onTap_runningActionsCount = 0;
} else if (window.obj1974_onTap_runningActionsCount == 0) {
	obj1974_onTap_actionGroup1();
}
}













































};
obj1974_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1974_onTap_activeActionGroupIndex = -1;
		$("#obj1974").trigger("obj1974_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1974) {
				console.warn("de-queueing event obj1974." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1974").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1974_onTap_activeActionGroupIndex = 1;
	














































};
obj1387_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1387_onTap_activeActionGroupIndex = -1;
		$("#obj1387").trigger("obj1387_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1387) {
				console.warn("de-queueing event obj1387." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1387").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1387_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_2959();
function goToPage_2959() {
	window.obj1387_onTap_runningActionsCount = obj1387_onTap_runningActionsCount + 1;

	$("#anchor21")[0].click();
	window.obj1387_onTap_runningActionsCount = window.obj1387_onTap_runningActionsCount - 1;

if (window.obj1387_onTap_runningActionsCount < 0) {
	window.obj1387_onTap_runningActionsCount = 0;
} else if (window.obj1387_onTap_runningActionsCount == 0) {
	obj1387_onTap_actionGroup1();
}
}













































};
obj1387_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1387_onTap_activeActionGroupIndex = -1;
		$("#obj1387").trigger("obj1387_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1387) {
				console.warn("de-queueing event obj1387." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1387").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1387_onTap_activeActionGroupIndex = 1;
	














































};
obj1380_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1380_onTap_activeActionGroupIndex = -1;
		$("#obj1380").trigger("obj1380_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1380) {
				console.warn("de-queueing event obj1380." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1380").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1380_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj1380 
hide_3020();
function hide_3020() {
	var selector = "#obj1380";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1380_onTap_runningActionsCount = obj1380_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1380_onTap_runningActionsCount = window.obj1380_onTap_runningActionsCount - 1;

if (window.obj1380_onTap_runningActionsCount < 0) {
	window.obj1380_onTap_runningActionsCount = 0;
} else if (window.obj1380_onTap_runningActionsCount == 0) {
	obj1380_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3020(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1380_onTap_runningActionsCount = window.obj1380_onTap_runningActionsCount - 1;

if (window.obj1380_onTap_runningActionsCount < 0) {
	window.obj1380_onTap_runningActionsCount = 0;
} else if (window.obj1380_onTap_runningActionsCount == 0) {
	obj1380_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj1380_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1380_onTap_activeActionGroupIndex = -1;
		$("#obj1380").trigger("obj1380_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1380) {
				console.warn("de-queueing event obj1380." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1380").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1380_onTap_activeActionGroupIndex = 1;
	


//	action: show 
//	selector: #obj1382
(function(){
	window.obj1380_onTap_runningActionsCount = obj1380_onTap_runningActionsCount + 1;


	var selector = "#obj1382";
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
					window.obj1380_onTap_runningActionsCount = window.obj1380_onTap_runningActionsCount - 1;

if (window.obj1380_onTap_runningActionsCount < 0) {
	window.obj1380_onTap_runningActionsCount = 0;
} else if (window.obj1380_onTap_runningActionsCount == 0) {
	obj1380_onTap_actionGroup2();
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
				window.obj1380_onTap_runningActionsCount = window.obj1380_onTap_runningActionsCount - 1;

if (window.obj1380_onTap_runningActionsCount < 0) {
	window.obj1380_onTap_runningActionsCount = 0;
} else if (window.obj1380_onTap_runningActionsCount == 0) {
	obj1380_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj1380_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1380_onTap_activeActionGroupIndex = -1;
		$("#obj1380").trigger("obj1380_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1380) {
				console.warn("de-queueing event obj1380." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1380").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1380_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj1974 
hide_3016();
function hide_3016() {
	var selector = "#obj1974";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1380_onTap_runningActionsCount = obj1380_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1380_onTap_runningActionsCount = window.obj1380_onTap_runningActionsCount - 1;

if (window.obj1380_onTap_runningActionsCount < 0) {
	window.obj1380_onTap_runningActionsCount = 0;
} else if (window.obj1380_onTap_runningActionsCount == 0) {
	obj1380_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3016(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1380_onTap_runningActionsCount = window.obj1380_onTap_runningActionsCount - 1;

if (window.obj1380_onTap_runningActionsCount < 0) {
	window.obj1380_onTap_runningActionsCount = 0;
} else if (window.obj1380_onTap_runningActionsCount == 0) {
	obj1380_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj1380_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1380_onTap_activeActionGroupIndex = -1;
		$("#obj1380").trigger("obj1380_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1380) {
				console.warn("de-queueing event obj1380." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1380").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1380_onTap_activeActionGroupIndex = 3;
	


//	action: show 
//	selector: #obj3014
(function(){
	window.obj1380_onTap_runningActionsCount = obj1380_onTap_runningActionsCount + 1;


	var selector = "#obj3014";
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
					window.obj1380_onTap_runningActionsCount = window.obj1380_onTap_runningActionsCount - 1;

if (window.obj1380_onTap_runningActionsCount < 0) {
	window.obj1380_onTap_runningActionsCount = 0;
} else if (window.obj1380_onTap_runningActionsCount == 0) {
	obj1380_onTap_actionGroup4();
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
				window.obj1380_onTap_runningActionsCount = window.obj1380_onTap_runningActionsCount - 1;

if (window.obj1380_onTap_runningActionsCount < 0) {
	window.obj1380_onTap_runningActionsCount = 0;
} else if (window.obj1380_onTap_runningActionsCount == 0) {
	obj1380_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj1380_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1380_onTap_activeActionGroupIndex = -1;
		$("#obj1380").trigger("obj1380_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1380) {
				console.warn("de-queueing event obj1380." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1380").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1380_onTap_activeActionGroupIndex = 4;
	














































};
obj1368_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1368_onTap_activeActionGroupIndex = -1;
		$("#obj1368").trigger("obj1368_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1368) {
				console.warn("de-queueing event obj1368." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1368").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1368_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj2968
(function(){
	window.obj1368_onTap_runningActionsCount = obj1368_onTap_runningActionsCount + 1;


	var selector = "#obj2968";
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
					window.obj1368_onTap_runningActionsCount = window.obj1368_onTap_runningActionsCount - 1;

if (window.obj1368_onTap_runningActionsCount < 0) {
	window.obj1368_onTap_runningActionsCount = 0;
} else if (window.obj1368_onTap_runningActionsCount == 0) {
	obj1368_onTap_actionGroup1();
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
				window.obj1368_onTap_runningActionsCount = window.obj1368_onTap_runningActionsCount - 1;

if (window.obj1368_onTap_runningActionsCount < 0) {
	window.obj1368_onTap_runningActionsCount = 0;
} else if (window.obj1368_onTap_runningActionsCount == 0) {
	obj1368_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj1368_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1368_onTap_activeActionGroupIndex = -1;
		$("#obj1368").trigger("obj1368_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1368) {
				console.warn("de-queueing event obj1368." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1368").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1368_onTap_activeActionGroupIndex = 1;
	







//	action: playMovie
//	target: obj2968 
playMovie_1371();
function playMovie_1371() {
	window.obj1368_onTap_runningActionsCount = obj1368_onTap_runningActionsCount + 1;

	var myVideo = $("#obj2968")[0];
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
		    window.obj1368_onTap_runningActionsCount = window.obj1368_onTap_runningActionsCount - 1;

if (window.obj1368_onTap_runningActionsCount < 0) {
	window.obj1368_onTap_runningActionsCount = 0;
} else if (window.obj1368_onTap_runningActionsCount == 0) {
	obj1368_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj1368_onTap_runningActionsCount = window.obj1368_onTap_runningActionsCount - 1;

if (window.obj1368_onTap_runningActionsCount < 0) {
	window.obj1368_onTap_runningActionsCount = 0;
} else if (window.obj1368_onTap_runningActionsCount == 0) {
	obj1368_onTap_actionGroup2();
}
	}
}






































};
obj1368_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1368_onTap_activeActionGroupIndex = -1;
		$("#obj1368").trigger("obj1368_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1368) {
				console.warn("de-queueing event obj1368." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1368").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1368_onTap_activeActionGroupIndex = 2;
	


//	action: show 
//	selector: #obj1374
(function(){
	window.obj1368_onTap_runningActionsCount = obj1368_onTap_runningActionsCount + 1;


	var selector = "#obj1374";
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
					window.obj1368_onTap_runningActionsCount = window.obj1368_onTap_runningActionsCount - 1;

if (window.obj1368_onTap_runningActionsCount < 0) {
	window.obj1368_onTap_runningActionsCount = 0;
} else if (window.obj1368_onTap_runningActionsCount == 0) {
	obj1368_onTap_actionGroup3();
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
				window.obj1368_onTap_runningActionsCount = window.obj1368_onTap_runningActionsCount - 1;

if (window.obj1368_onTap_runningActionsCount < 0) {
	window.obj1368_onTap_runningActionsCount = 0;
} else if (window.obj1368_onTap_runningActionsCount == 0) {
	obj1368_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj1368_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1368_onTap_activeActionGroupIndex = -1;
		$("#obj1368").trigger("obj1368_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1368) {
				console.warn("de-queueing event obj1368." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1368").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1368_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj1368 
hide_1373();
function hide_1373() {
	var selector = "#obj1368";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1368_onTap_runningActionsCount = obj1368_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1368_onTap_runningActionsCount = window.obj1368_onTap_runningActionsCount - 1;

if (window.obj1368_onTap_runningActionsCount < 0) {
	window.obj1368_onTap_runningActionsCount = 0;
} else if (window.obj1368_onTap_runningActionsCount == 0) {
	obj1368_onTap_actionGroup4();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1373(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1368_onTap_runningActionsCount = window.obj1368_onTap_runningActionsCount - 1;

if (window.obj1368_onTap_runningActionsCount < 0) {
	window.obj1368_onTap_runningActionsCount = 0;
} else if (window.obj1368_onTap_runningActionsCount == 0) {
	obj1368_onTap_actionGroup4();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj1368_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1368_onTap_activeActionGroupIndex = -1;
		$("#obj1368").trigger("obj1368_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1368) {
				console.warn("de-queueing event obj1368." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1368").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1368_onTap_activeActionGroupIndex = 4;
	














































};
obj1374_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1374_onTap_activeActionGroupIndex = -1;
		$("#obj1374").trigger("obj1374_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1374) {
				console.warn("de-queueing event obj1374." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1374").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1374_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj1368
(function(){
	window.obj1374_onTap_runningActionsCount = obj1374_onTap_runningActionsCount + 1;


	var selector = "#obj1368";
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
					window.obj1374_onTap_runningActionsCount = window.obj1374_onTap_runningActionsCount - 1;

if (window.obj1374_onTap_runningActionsCount < 0) {
	window.obj1374_onTap_runningActionsCount = 0;
} else if (window.obj1374_onTap_runningActionsCount == 0) {
	obj1374_onTap_actionGroup1();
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
				window.obj1374_onTap_runningActionsCount = window.obj1374_onTap_runningActionsCount - 1;

if (window.obj1374_onTap_runningActionsCount < 0) {
	window.obj1374_onTap_runningActionsCount = 0;
} else if (window.obj1374_onTap_runningActionsCount == 0) {
	obj1374_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj1374_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1374_onTap_activeActionGroupIndex = -1;
		$("#obj1374").trigger("obj1374_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1374) {
				console.warn("de-queueing event obj1374." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1374").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1374_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj1374 
hide_1377();
function hide_1377() {
	var selector = "#obj1374";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1374_onTap_runningActionsCount = obj1374_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1374_onTap_runningActionsCount = window.obj1374_onTap_runningActionsCount - 1;

if (window.obj1374_onTap_runningActionsCount < 0) {
	window.obj1374_onTap_runningActionsCount = 0;
} else if (window.obj1374_onTap_runningActionsCount == 0) {
	obj1374_onTap_actionGroup2();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1377(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1374_onTap_runningActionsCount = window.obj1374_onTap_runningActionsCount - 1;

if (window.obj1374_onTap_runningActionsCount < 0) {
	window.obj1374_onTap_runningActionsCount = 0;
} else if (window.obj1374_onTap_runningActionsCount == 0) {
	obj1374_onTap_actionGroup2();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj1374_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1374_onTap_activeActionGroupIndex = -1;
		$("#obj1374").trigger("obj1374_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1374) {
				console.warn("de-queueing event obj1374." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1374").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1374_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj2968 
hide_1378();
function hide_1378() {
	var selector = "#obj2968";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1374_onTap_runningActionsCount = obj1374_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1374_onTap_runningActionsCount = window.obj1374_onTap_runningActionsCount - 1;

if (window.obj1374_onTap_runningActionsCount < 0) {
	window.obj1374_onTap_runningActionsCount = 0;
} else if (window.obj1374_onTap_runningActionsCount == 0) {
	obj1374_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1378(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1374_onTap_runningActionsCount = window.obj1374_onTap_runningActionsCount - 1;

if (window.obj1374_onTap_runningActionsCount < 0) {
	window.obj1374_onTap_runningActionsCount = 0;
} else if (window.obj1374_onTap_runningActionsCount == 0) {
	obj1374_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}







//	action: stopMovie 
//	target: obj2968 
stopMovie_1379();
function stopMovie_1379() {
	window.obj1374_onTap_runningActionsCount = obj1374_onTap_runningActionsCount + 1;

	var myVideo = $("#obj2968")[0];
	myVideo.pause();
	window.obj1374_onTap_runningActionsCount = window.obj1374_onTap_runningActionsCount - 1;

if (window.obj1374_onTap_runningActionsCount < 0) {
	window.obj1374_onTap_runningActionsCount = 0;
} else if (window.obj1374_onTap_runningActionsCount == 0) {
	obj1374_onTap_actionGroup3();
}
}




































};
obj1374_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1374_onTap_activeActionGroupIndex = -1;
		$("#obj1374").trigger("obj1374_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1374) {
				console.warn("de-queueing event obj1374." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1374").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1374_onTap_activeActionGroupIndex = 3;
	














































};
obj1382_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1382_onTap_activeActionGroupIndex = -1;
		$("#obj1382").trigger("obj1382_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1382) {
				console.warn("de-queueing event obj1382." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1382").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1382_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj1382 
hide_3022();
function hide_3022() {
	var selector = "#obj1382";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1382_onTap_runningActionsCount = obj1382_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1382_onTap_runningActionsCount = window.obj1382_onTap_runningActionsCount - 1;

if (window.obj1382_onTap_runningActionsCount < 0) {
	window.obj1382_onTap_runningActionsCount = 0;
} else if (window.obj1382_onTap_runningActionsCount == 0) {
	obj1382_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3022(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1382_onTap_runningActionsCount = window.obj1382_onTap_runningActionsCount - 1;

if (window.obj1382_onTap_runningActionsCount < 0) {
	window.obj1382_onTap_runningActionsCount = 0;
} else if (window.obj1382_onTap_runningActionsCount == 0) {
	obj1382_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: hide
//	selector: obj#obj3014 
hide_3018();
function hide_3018() {
	var selector = "#obj3014";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1382_onTap_runningActionsCount = obj1382_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1382_onTap_runningActionsCount = window.obj1382_onTap_runningActionsCount - 1;

if (window.obj1382_onTap_runningActionsCount < 0) {
	window.obj1382_onTap_runningActionsCount = 0;
} else if (window.obj1382_onTap_runningActionsCount == 0) {
	obj1382_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3018(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1382_onTap_runningActionsCount = window.obj1382_onTap_runningActionsCount - 1;

if (window.obj1382_onTap_runningActionsCount < 0) {
	window.obj1382_onTap_runningActionsCount = 0;
} else if (window.obj1382_onTap_runningActionsCount == 0) {
	obj1382_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: show 
//	selector: #obj1380
(function(){
	window.obj1382_onTap_runningActionsCount = obj1382_onTap_runningActionsCount + 1;


	var selector = "#obj1380";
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
					window.obj1382_onTap_runningActionsCount = window.obj1382_onTap_runningActionsCount - 1;

if (window.obj1382_onTap_runningActionsCount < 0) {
	window.obj1382_onTap_runningActionsCount = 0;
} else if (window.obj1382_onTap_runningActionsCount == 0) {
	obj1382_onTap_actionGroup1();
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
				window.obj1382_onTap_runningActionsCount = window.obj1382_onTap_runningActionsCount - 1;

if (window.obj1382_onTap_runningActionsCount < 0) {
	window.obj1382_onTap_runningActionsCount = 0;
} else if (window.obj1382_onTap_runningActionsCount == 0) {
	obj1382_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj1382_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1382_onTap_activeActionGroupIndex = -1;
		$("#obj1382").trigger("obj1382_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1382) {
				console.warn("de-queueing event obj1382." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1382").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1382_onTap_activeActionGroupIndex = 1;
	


//	action: show 
//	selector: #obj1974
(function(){
	window.obj1382_onTap_runningActionsCount = obj1382_onTap_runningActionsCount + 1;


	var selector = "#obj1974";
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
					window.obj1382_onTap_runningActionsCount = window.obj1382_onTap_runningActionsCount - 1;

if (window.obj1382_onTap_runningActionsCount < 0) {
	window.obj1382_onTap_runningActionsCount = 0;
} else if (window.obj1382_onTap_runningActionsCount == 0) {
	obj1382_onTap_actionGroup2();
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
				window.obj1382_onTap_runningActionsCount = window.obj1382_onTap_runningActionsCount - 1;

if (window.obj1382_onTap_runningActionsCount < 0) {
	window.obj1382_onTap_runningActionsCount = 0;
} else if (window.obj1382_onTap_runningActionsCount == 0) {
	obj1382_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj1382_onTap_actionGroup2 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1382_onTap_activeActionGroupIndex = -1;
		$("#obj1382").trigger("obj1382_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1382) {
				console.warn("de-queueing event obj1382." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1382").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1382_onTap_activeActionGroupIndex = 2;
	














































};
obj1361_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1361_onTap_activeActionGroupIndex = -1;
		$("#obj1361").trigger("obj1361_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1361) {
				console.warn("de-queueing event obj1361." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1361").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1361_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_2943();
function goToPage_2943() {
	window.obj1361_onTap_runningActionsCount = obj1361_onTap_runningActionsCount + 1;

	$("#anchor22")[0].click();
	window.obj1361_onTap_runningActionsCount = window.obj1361_onTap_runningActionsCount - 1;

if (window.obj1361_onTap_runningActionsCount < 0) {
	window.obj1361_onTap_runningActionsCount = 0;
} else if (window.obj1361_onTap_runningActionsCount == 0) {
	obj1361_onTap_actionGroup1();
}
}













































};
obj1361_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1361_onTap_activeActionGroupIndex = -1;
		$("#obj1361").trigger("obj1361_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1361) {
				console.warn("de-queueing event obj1361." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1361").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1361_onTap_activeActionGroupIndex = 1;
	














































};
obj1363_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1363_onTap_activeActionGroupIndex = -1;
		$("#obj1363").trigger("obj1363_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1363) {
				console.warn("de-queueing event obj1363." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1363").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1363_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_2958();
function goToPage_2958() {
	window.obj1363_onTap_runningActionsCount = obj1363_onTap_runningActionsCount + 1;

	$("#anchor23")[0].click();
	window.obj1363_onTap_runningActionsCount = window.obj1363_onTap_runningActionsCount - 1;

if (window.obj1363_onTap_runningActionsCount < 0) {
	window.obj1363_onTap_runningActionsCount = 0;
} else if (window.obj1363_onTap_runningActionsCount == 0) {
	obj1363_onTap_actionGroup1();
}
}













































};
obj1363_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1363_onTap_activeActionGroupIndex = -1;
		$("#obj1363").trigger("obj1363_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1363) {
				console.warn("de-queueing event obj1363." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1363").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1363_onTap_activeActionGroupIndex = 1;
	














































};
obj1384_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1384_onTap_activeActionGroupIndex = -1;
		$("#obj1384").trigger("obj1384_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1384) {
				console.warn("de-queueing event obj1384." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1384").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1384_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1386();
function goToPage_1386() {
	window.obj1384_onTap_runningActionsCount = obj1384_onTap_runningActionsCount + 1;

	$("#anchor24")[0].click();
	window.obj1384_onTap_runningActionsCount = window.obj1384_onTap_runningActionsCount - 1;

if (window.obj1384_onTap_runningActionsCount < 0) {
	window.obj1384_onTap_runningActionsCount = 0;
} else if (window.obj1384_onTap_runningActionsCount == 0) {
	obj1384_onTap_actionGroup1();
}
}













































};
obj1384_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1384_onTap_activeActionGroupIndex = -1;
		$("#obj1384").trigger("obj1384_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1384) {
				console.warn("de-queueing event obj1384." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1384").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1384_onTap_activeActionGroupIndex = 1;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		






























































/*
 *
 *   obj1974: Event Touch Down
 *
 */

$("#obj1974").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1974_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1974_onTap is still running");
	return;
}
var obj1974_onTap_runningActionsCount = 0;
var obj1974_onTap_loopCount = 0;
obj1974_onTap_actionGroup0();
});

















































































































/*
 *
 *   obj1387: Event Touch Down
 *
 */

$("#obj1387").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1387_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1387_onTap is still running");
	return;
}
var obj1387_onTap_runningActionsCount = 0;
var obj1387_onTap_loopCount = 0;
obj1387_onTap_actionGroup0();
});


















/*
 *
 *   obj1380: Event Touch Down
 *
 */

$("#obj1380").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1380_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1380_onTap is still running");
	return;
}
var obj1380_onTap_runningActionsCount = 0;
var obj1380_onTap_loopCount = 0;
obj1380_onTap_actionGroup0();
});





































/*
 *
 *   obj1368: Event Touch Down
 *
 */

$("#obj1368").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1368_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1368_onTap is still running");
	return;
}
var obj1368_onTap_runningActionsCount = 0;
var obj1368_onTap_loopCount = 0;
obj1368_onTap_actionGroup0();
});


















/*
 *
 *   obj1374: Event Touch Down
 *
 */

$("#obj1374").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1374_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1374_onTap is still running");
	return;
}
var obj1374_onTap_runningActionsCount = 0;
var obj1374_onTap_loopCount = 0;
obj1374_onTap_actionGroup0();
});


















/*
 *
 *   obj1382: Event Touch Down
 *
 */

$("#obj1382").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1382_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1382_onTap is still running");
	return;
}
var obj1382_onTap_runningActionsCount = 0;
var obj1382_onTap_loopCount = 0;
obj1382_onTap_actionGroup0();
});


















/*
 *
 *   obj1361: Event Touch Down
 *
 */

$("#obj1361").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1361_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1361_onTap is still running");
	return;
}
var obj1361_onTap_runningActionsCount = 0;
var obj1361_onTap_loopCount = 0;
obj1361_onTap_actionGroup0();
});


















/*
 *
 *   obj1363: Event Touch Down
 *
 */

$("#obj1363").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1363_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1363_onTap is still running");
	return;
}
var obj1363_onTap_runningActionsCount = 0;
var obj1363_onTap_loopCount = 0;
obj1363_onTap_actionGroup0();
});


















/*
 *
 *   obj1384: Event Touch Down
 *
 */

$("#obj1384").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1384_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1384_onTap is still running");
	return;
}
var obj1384_onTap_runningActionsCount = 0;
var obj1384_onTap_loopCount = 0;
obj1384_onTap_actionGroup0();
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
	
$("#obj2956").trigger('SCEventShow');
$("#obj1390").trigger('SCEventShow');
$("#obj1392").trigger('SCEventShow');
$("#obj1974").trigger('SCEventShow');
$("#obj1394").trigger('SCEventShow');
$("#obj1396").trigger('SCEventShow');
$("#obj1359").trigger('SCEventShow');
$("#obj1387").trigger('SCEventShow');
$("#obj1380").trigger('SCEventShow');
$("#obj1365").trigger('SCEventShow');
$("#obj1368").trigger('SCEventShow');
$("#obj1361").trigger('SCEventShow');
$("#obj1363").trigger('SCEventShow');
$("#obj1384").trigger('SCEventShow');
	

});