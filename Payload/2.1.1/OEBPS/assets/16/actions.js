pubcoder.projectID = pubcoder.projectID || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.id = pubcoder.project.id || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.title = pubcoder.project.title || "Momo and the Leopards";
pubcoder.page.id = pubcoder.page.id || 591;
pubcoder.page.title = pubcoder.page.title || "Activity 1 Fill in the blanks";
pubcoder.page.number = pubcoder.page.number || 16;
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
var obj5146_onTap_activeActionGroupIndex = -1;
var obj5146_onTap_runningActionsCount = 0;
var obj5146_onTap_loopCount = 0;
var obj2563_onTap_activeActionGroupIndex = -1;
var obj2563_onTap_runningActionsCount = 0;
var obj2563_onTap_loopCount = 0;
var obj2590_onTap_activeActionGroupIndex = -1;
var obj2590_onTap_runningActionsCount = 0;
var obj2590_onTap_loopCount = 0;
var obj2588_onTap_activeActionGroupIndex = -1;
var obj2588_onTap_runningActionsCount = 0;
var obj2588_onTap_loopCount = 0;
var obj2579_onTap_activeActionGroupIndex = -1;
var obj2579_onTap_runningActionsCount = 0;
var obj2579_onTap_loopCount = 0;
var obj2573_onTap_activeActionGroupIndex = -1;
var obj2573_onTap_runningActionsCount = 0;
var obj2573_onTap_loopCount = 0;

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
	
(function (){
	const objId = "obj3705";

	const config = {
		appdata: {
			checksum: "5A2637FE22B6AD2FC1BA5296220D8C4D",
			assessmentID: "fillInTheGaps3705",
			assessmentCategory: ""
		},
		options: {
			mode: "fillInModePlace",
			displayCorrectAlongTheWay: true,
			inputAriaLabel: "",
			caseSensitive: true,
			correctAnswerAccessibilityLabel : "(Correct Answer)",
			wrongAnswerAccessibilityLabel: "(Wrong Answer)",
		}
	};
	
	var controller = new SCFillInTheGaps(objId, config);
	pubcoder.controllers.SCFillInTheGaps = pubcoder.controllers.SCFillInTheGaps || {};
	pubcoder.controllers.SCFillInTheGaps[objId] = controller;
	pubcoder.controllers.all[objId] = controller;

})();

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
		
obj5146_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj5146_onTap_activeActionGroupIndex = -1;
		$("#obj5146").trigger("obj5146_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 5146) {
				console.warn("de-queueing event obj5146." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj5146").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj5146_onTap_activeActionGroupIndex = 0;
	





























//	action: Run JavaScript
runjs_5148();
function runjs_5148() {
	window.obj5146_onTap_runningActionsCount = obj5146_onTap_runningActionsCount + 1;


	pubcoder.controllers.SCFillInTheGaps["obj3705"].reset(); 
	
	setTimeout(function() {
		window.obj5146_onTap_runningActionsCount = window.obj5146_onTap_runningActionsCount - 1;

if (window.obj5146_onTap_runningActionsCount < 0) {
	window.obj5146_onTap_runningActionsCount = 0;
} else if (window.obj5146_onTap_runningActionsCount == 0) {
	obj5146_onTap_actionGroup1();
}
	}, 1);
}

















};
obj5146_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj5146_onTap_activeActionGroupIndex = -1;
		$("#obj5146").trigger("obj5146_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 5146) {
				console.warn("de-queueing event obj5146." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj5146").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj5146_onTap_activeActionGroupIndex = 1;
	














































};
obj2563_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2563_onTap_activeActionGroupIndex = -1;
		$("#obj2563").trigger("obj2563_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2563) {
				console.warn("de-queueing event obj2563." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2563").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2563_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_4005();
function goToPage_4005() {
	window.obj2563_onTap_runningActionsCount = obj2563_onTap_runningActionsCount + 1;

	$("#anchor122")[0].click();
	window.obj2563_onTap_runningActionsCount = window.obj2563_onTap_runningActionsCount - 1;

if (window.obj2563_onTap_runningActionsCount < 0) {
	window.obj2563_onTap_runningActionsCount = 0;
} else if (window.obj2563_onTap_runningActionsCount == 0) {
	obj2563_onTap_actionGroup1();
}
}













































};
obj2563_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2563_onTap_activeActionGroupIndex = -1;
		$("#obj2563").trigger("obj2563_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2563) {
				console.warn("de-queueing event obj2563." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2563").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2563_onTap_activeActionGroupIndex = 1;
	














































};
obj2590_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2590_onTap_activeActionGroupIndex = -1;
		$("#obj2590").trigger("obj2590_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2590) {
				console.warn("de-queueing event obj2590." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2590").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2590_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_4003();
function goToPage_4003() {
	window.obj2590_onTap_runningActionsCount = obj2590_onTap_runningActionsCount + 1;

	$("#anchor123")[0].click();
	window.obj2590_onTap_runningActionsCount = window.obj2590_onTap_runningActionsCount - 1;

if (window.obj2590_onTap_runningActionsCount < 0) {
	window.obj2590_onTap_runningActionsCount = 0;
} else if (window.obj2590_onTap_runningActionsCount == 0) {
	obj2590_onTap_actionGroup1();
}
}













































};
obj2590_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2590_onTap_activeActionGroupIndex = -1;
		$("#obj2590").trigger("obj2590_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2590) {
				console.warn("de-queueing event obj2590." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2590").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2590_onTap_activeActionGroupIndex = 1;
	














































};
obj2588_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2588_onTap_activeActionGroupIndex = -1;
		$("#obj2588").trigger("obj2588_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2588) {
				console.warn("de-queueing event obj2588." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2588").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2588_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_4004();
function goToPage_4004() {
	window.obj2588_onTap_runningActionsCount = obj2588_onTap_runningActionsCount + 1;

	$("#anchor124")[0].click();
	window.obj2588_onTap_runningActionsCount = window.obj2588_onTap_runningActionsCount - 1;

if (window.obj2588_onTap_runningActionsCount < 0) {
	window.obj2588_onTap_runningActionsCount = 0;
} else if (window.obj2588_onTap_runningActionsCount == 0) {
	obj2588_onTap_actionGroup1();
}
}













































};
obj2588_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2588_onTap_activeActionGroupIndex = -1;
		$("#obj2588").trigger("obj2588_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2588) {
				console.warn("de-queueing event obj2588." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2588").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2588_onTap_activeActionGroupIndex = 1;
	














































};
obj2579_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2579_onTap_activeActionGroupIndex = -1;
		$("#obj2579").trigger("obj2579_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2579) {
				console.warn("de-queueing event obj2579." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2579").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2579_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj5143
(function(){
	window.obj2579_onTap_runningActionsCount = obj2579_onTap_runningActionsCount + 1;


	var selector = "#obj5143";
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
					window.obj2579_onTap_runningActionsCount = window.obj2579_onTap_runningActionsCount - 1;

if (window.obj2579_onTap_runningActionsCount < 0) {
	window.obj2579_onTap_runningActionsCount = 0;
} else if (window.obj2579_onTap_runningActionsCount == 0) {
	obj2579_onTap_actionGroup1();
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
				window.obj2579_onTap_runningActionsCount = window.obj2579_onTap_runningActionsCount - 1;

if (window.obj2579_onTap_runningActionsCount < 0) {
	window.obj2579_onTap_runningActionsCount = 0;
} else if (window.obj2579_onTap_runningActionsCount == 0) {
	obj2579_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj2579_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2579_onTap_activeActionGroupIndex = -1;
		$("#obj2579").trigger("obj2579_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2579) {
				console.warn("de-queueing event obj2579." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2579").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2579_onTap_activeActionGroupIndex = 1;
	







//	action: playMovie
//	target: obj5143 
playMovie_2582();
function playMovie_2582() {
	window.obj2579_onTap_runningActionsCount = obj2579_onTap_runningActionsCount + 1;

	var myVideo = $("#obj5143")[0];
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
		    window.obj2579_onTap_runningActionsCount = window.obj2579_onTap_runningActionsCount - 1;

if (window.obj2579_onTap_runningActionsCount < 0) {
	window.obj2579_onTap_runningActionsCount = 0;
} else if (window.obj2579_onTap_runningActionsCount == 0) {
	obj2579_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj2579_onTap_runningActionsCount = window.obj2579_onTap_runningActionsCount - 1;

if (window.obj2579_onTap_runningActionsCount < 0) {
	window.obj2579_onTap_runningActionsCount = 0;
} else if (window.obj2579_onTap_runningActionsCount == 0) {
	obj2579_onTap_actionGroup2();
}
	}
}






































};
obj2579_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2579_onTap_activeActionGroupIndex = -1;
		$("#obj2579").trigger("obj2579_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2579) {
				console.warn("de-queueing event obj2579." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2579").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2579_onTap_activeActionGroupIndex = 2;
	


//	action: show 
//	selector: #obj2573
(function(){
	window.obj2579_onTap_runningActionsCount = obj2579_onTap_runningActionsCount + 1;


	var selector = "#obj2573";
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
					window.obj2579_onTap_runningActionsCount = window.obj2579_onTap_runningActionsCount - 1;

if (window.obj2579_onTap_runningActionsCount < 0) {
	window.obj2579_onTap_runningActionsCount = 0;
} else if (window.obj2579_onTap_runningActionsCount == 0) {
	obj2579_onTap_actionGroup3();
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
				window.obj2579_onTap_runningActionsCount = window.obj2579_onTap_runningActionsCount - 1;

if (window.obj2579_onTap_runningActionsCount < 0) {
	window.obj2579_onTap_runningActionsCount = 0;
} else if (window.obj2579_onTap_runningActionsCount == 0) {
	obj2579_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj2579_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2579_onTap_activeActionGroupIndex = -1;
		$("#obj2579").trigger("obj2579_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2579) {
				console.warn("de-queueing event obj2579." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2579").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2579_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj2579 
hide_2584();
function hide_2584() {
	var selector = "#obj2579";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj2579_onTap_runningActionsCount = obj2579_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj2579_onTap_runningActionsCount = window.obj2579_onTap_runningActionsCount - 1;

if (window.obj2579_onTap_runningActionsCount < 0) {
	window.obj2579_onTap_runningActionsCount = 0;
} else if (window.obj2579_onTap_runningActionsCount == 0) {
	obj2579_onTap_actionGroup4();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_2584(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj2579_onTap_runningActionsCount = window.obj2579_onTap_runningActionsCount - 1;

if (window.obj2579_onTap_runningActionsCount < 0) {
	window.obj2579_onTap_runningActionsCount = 0;
} else if (window.obj2579_onTap_runningActionsCount == 0) {
	obj2579_onTap_actionGroup4();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj2579_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2579_onTap_activeActionGroupIndex = -1;
		$("#obj2579").trigger("obj2579_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2579) {
				console.warn("de-queueing event obj2579." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2579").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2579_onTap_activeActionGroupIndex = 4;
	














































};
obj2573_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2573_onTap_activeActionGroupIndex = -1;
		$("#obj2573").trigger("obj2573_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2573) {
				console.warn("de-queueing event obj2573." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2573").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2573_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj2579
(function(){
	window.obj2573_onTap_runningActionsCount = obj2573_onTap_runningActionsCount + 1;


	var selector = "#obj2579";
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
					window.obj2573_onTap_runningActionsCount = window.obj2573_onTap_runningActionsCount - 1;

if (window.obj2573_onTap_runningActionsCount < 0) {
	window.obj2573_onTap_runningActionsCount = 0;
} else if (window.obj2573_onTap_runningActionsCount == 0) {
	obj2573_onTap_actionGroup1();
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
				window.obj2573_onTap_runningActionsCount = window.obj2573_onTap_runningActionsCount - 1;

if (window.obj2573_onTap_runningActionsCount < 0) {
	window.obj2573_onTap_runningActionsCount = 0;
} else if (window.obj2573_onTap_runningActionsCount == 0) {
	obj2573_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj2573_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2573_onTap_activeActionGroupIndex = -1;
		$("#obj2573").trigger("obj2573_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2573) {
				console.warn("de-queueing event obj2573." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2573").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2573_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj2573 
hide_2576();
function hide_2576() {
	var selector = "#obj2573";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj2573_onTap_runningActionsCount = obj2573_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj2573_onTap_runningActionsCount = window.obj2573_onTap_runningActionsCount - 1;

if (window.obj2573_onTap_runningActionsCount < 0) {
	window.obj2573_onTap_runningActionsCount = 0;
} else if (window.obj2573_onTap_runningActionsCount == 0) {
	obj2573_onTap_actionGroup2();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_2576(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj2573_onTap_runningActionsCount = window.obj2573_onTap_runningActionsCount - 1;

if (window.obj2573_onTap_runningActionsCount < 0) {
	window.obj2573_onTap_runningActionsCount = 0;
} else if (window.obj2573_onTap_runningActionsCount == 0) {
	obj2573_onTap_actionGroup2();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj2573_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2573_onTap_activeActionGroupIndex = -1;
		$("#obj2573").trigger("obj2573_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2573) {
				console.warn("de-queueing event obj2573." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2573").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2573_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj5143 
hide_2577();
function hide_2577() {
	var selector = "#obj5143";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj2573_onTap_runningActionsCount = obj2573_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj2573_onTap_runningActionsCount = window.obj2573_onTap_runningActionsCount - 1;

if (window.obj2573_onTap_runningActionsCount < 0) {
	window.obj2573_onTap_runningActionsCount = 0;
} else if (window.obj2573_onTap_runningActionsCount == 0) {
	obj2573_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_2577(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj2573_onTap_runningActionsCount = window.obj2573_onTap_runningActionsCount - 1;

if (window.obj2573_onTap_runningActionsCount < 0) {
	window.obj2573_onTap_runningActionsCount = 0;
} else if (window.obj2573_onTap_runningActionsCount == 0) {
	obj2573_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}







//	action: stopMovie 
//	target: obj5143 
stopMovie_2578();
function stopMovie_2578() {
	window.obj2573_onTap_runningActionsCount = obj2573_onTap_runningActionsCount + 1;

	var myVideo = $("#obj5143")[0];
	myVideo.pause();
	window.obj2573_onTap_runningActionsCount = window.obj2573_onTap_runningActionsCount - 1;

if (window.obj2573_onTap_runningActionsCount < 0) {
	window.obj2573_onTap_runningActionsCount = 0;
} else if (window.obj2573_onTap_runningActionsCount == 0) {
	obj2573_onTap_actionGroup3();
}
}




































};
obj2573_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2573_onTap_activeActionGroupIndex = -1;
		$("#obj2573").trigger("obj2573_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2573) {
				console.warn("de-queueing event obj2573." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2573").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2573_onTap_activeActionGroupIndex = 3;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		










































































































































/*
 *
 *   obj5146: Event Touch Down
 *
 */

$("#obj5146").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj5146_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj5146_onTap is still running");
	return;
}
var obj5146_onTap_runningActionsCount = 0;
var obj5146_onTap_loopCount = 0;
obj5146_onTap_actionGroup0();
});





































/*
 *
 *   obj2563: Event Touch Down
 *
 */

$("#obj2563").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj2563_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2563_onTap is still running");
	return;
}
var obj2563_onTap_runningActionsCount = 0;
var obj2563_onTap_loopCount = 0;
obj2563_onTap_actionGroup0();
});


















/*
 *
 *   obj2590: Event Touch Down
 *
 */

$("#obj2590").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj2590_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2590_onTap is still running");
	return;
}
var obj2590_onTap_runningActionsCount = 0;
var obj2590_onTap_loopCount = 0;
obj2590_onTap_actionGroup0();
});


















/*
 *
 *   obj2588: Event Touch Down
 *
 */

$("#obj2588").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj2588_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2588_onTap is still running");
	return;
}
var obj2588_onTap_runningActionsCount = 0;
var obj2588_onTap_loopCount = 0;
obj2588_onTap_actionGroup0();
});


















/*
 *
 *   obj2579: Event Touch Down
 *
 */

$("#obj2579").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj2579_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2579_onTap is still running");
	return;
}
var obj2579_onTap_runningActionsCount = 0;
var obj2579_onTap_loopCount = 0;
obj2579_onTap_actionGroup0();
});


















/*
 *
 *   obj2573: Event Touch Down
 *
 */

$("#obj2573").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj2573_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2573_onTap is still running");
	return;
}
var obj2573_onTap_runningActionsCount = 0;
var obj2573_onTap_loopCount = 0;
obj2573_onTap_actionGroup0();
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
	
$("#obj3882").trigger('SCEventShow');
$("#obj3878").trigger('SCEventShow');
$("#obj2922").trigger('SCEventShow');
$("#obj3705").trigger('SCEventShow');
$("#obj3880").trigger('SCEventShow');
$("#obj3884").trigger('SCEventShow');
$("#obj5146").trigger('SCEventShow');
$("#obj2592").trigger('SCEventShow');
$("#obj2563").trigger('SCEventShow');
$("#obj2590").trigger('SCEventShow');
$("#obj2588").trigger('SCEventShow');
$("#obj2579").trigger('SCEventShow');
	

});