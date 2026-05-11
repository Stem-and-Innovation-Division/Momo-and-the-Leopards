pubcoder.projectID = pubcoder.projectID || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.id = pubcoder.project.id || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.title = pubcoder.project.title || "Momo and the Leopards";
pubcoder.page.id = pubcoder.page.id || 3923;
pubcoder.page.title = pubcoder.page.title || "Activity 3 complete the quiz";
pubcoder.page.number = pubcoder.page.number || 18;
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
var obj3926_onTap_activeActionGroupIndex = -1;
var obj3926_onTap_runningActionsCount = 0;
var obj3926_onTap_loopCount = 0;
var obj3928_onTap_activeActionGroupIndex = -1;
var obj3928_onTap_runningActionsCount = 0;
var obj3928_onTap_loopCount = 0;
var obj3933_onTap_activeActionGroupIndex = -1;
var obj3933_onTap_runningActionsCount = 0;
var obj3933_onTap_loopCount = 0;
var obj3939_onTap_activeActionGroupIndex = -1;
var obj3939_onTap_runningActionsCount = 0;
var obj3939_onTap_loopCount = 0;
var obj3945_onTap_activeActionGroupIndex = -1;
var obj3945_onTap_runningActionsCount = 0;
var obj3945_onTap_loopCount = 0;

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
	
(function (){
	const objId = "#obj4485";

	const options = {
    quiz: [{"answers":[{"choice":"obj4485_1_1_1","correct":true},{"choice":"obj4485_1_1_2","correct":false},{"choice":"obj4485_1_1_3","correct":false},{"choice":"obj4485_1_1_4","correct":false}],"question":"obj4485_1_1"},{"answers":[{"choice":"obj4485_1_2_1","correct":false},{"choice":"obj4485_1_2_2","correct":false},{"choice":"obj4485_1_2_3","correct":true},{"choice":"obj4485_1_2_4","correct":false}],"question":"obj4485_1_2"},{"answers":[{"choice":"obj4485_1_3_1","correct":false},{"choice":"obj4485_1_3_2","correct":true},{"choice":"obj4485_1_3_3","correct":false},{"choice":"obj4485_1_3_4","correct":false}],"question":"obj4485_1_3"},{"answers":[{"choice":"obj4485_1_4_1","correct":false},{"choice":"obj4485_1_4_2","correct":false},{"choice":"obj4485_1_4_3","correct":false},{"choice":"obj4485_1_4_4","correct":true}],"question":"obj4485_1_4"}],
    assessmentID: "quiz4485",
    assessmentCategory: "",
    
    uncompletedMessage: "Missing Answers!",
    perfectMessage: "Perfect!",
    mode: "ask-all",
    layout: "paged",
    numberOfQuestionsToAsk: 4,
    showMissed: true,
    enableReset: true,
    autosave: false,
    correctAnswerAccessibilityLabel: "(Correct Answer)",
    wrongAnswerAccessibilityLabel: "(Wrong Answer)",
    missingAnswerAccessibilityLabel: "(Missing Answer)"
	};

	var controller = new SCQuiz(objId, options);
	pubcoder.controllers.SCQuiz = pubcoder.controllers.SCQuiz || {};
	pubcoder.controllers.SCQuiz[objId] = controller;
	pubcoder.controllers.all[objId] = controller;
})();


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
		
obj3926_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3926_onTap_activeActionGroupIndex = -1;
		$("#obj3926").trigger("obj3926_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3926) {
				console.warn("de-queueing event obj3926." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3926").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3926_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3964();
function goToPage_3964() {
	window.obj3926_onTap_runningActionsCount = obj3926_onTap_runningActionsCount + 1;

	$("#anchor132")[0].click();
	window.obj3926_onTap_runningActionsCount = window.obj3926_onTap_runningActionsCount - 1;

if (window.obj3926_onTap_runningActionsCount < 0) {
	window.obj3926_onTap_runningActionsCount = 0;
} else if (window.obj3926_onTap_runningActionsCount == 0) {
	obj3926_onTap_actionGroup1();
}
}













































};
obj3926_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3926_onTap_activeActionGroupIndex = -1;
		$("#obj3926").trigger("obj3926_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3926) {
				console.warn("de-queueing event obj3926." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3926").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3926_onTap_activeActionGroupIndex = 1;
	














































};
obj3928_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3928_onTap_activeActionGroupIndex = -1;
		$("#obj3928").trigger("obj3928_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3928) {
				console.warn("de-queueing event obj3928." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3928").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3928_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3965();
function goToPage_3965() {
	window.obj3928_onTap_runningActionsCount = obj3928_onTap_runningActionsCount + 1;

	$("#anchor133")[0].click();
	window.obj3928_onTap_runningActionsCount = window.obj3928_onTap_runningActionsCount - 1;

if (window.obj3928_onTap_runningActionsCount < 0) {
	window.obj3928_onTap_runningActionsCount = 0;
} else if (window.obj3928_onTap_runningActionsCount == 0) {
	obj3928_onTap_actionGroup1();
}
}













































};
obj3928_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3928_onTap_activeActionGroupIndex = -1;
		$("#obj3928").trigger("obj3928_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3928) {
				console.warn("de-queueing event obj3928." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3928").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3928_onTap_activeActionGroupIndex = 1;
	














































};
obj3933_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3933_onTap_activeActionGroupIndex = -1;
		$("#obj3933").trigger("obj3933_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3933) {
				console.warn("de-queueing event obj3933." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3933").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3933_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj5153
(function(){
	window.obj3933_onTap_runningActionsCount = obj3933_onTap_runningActionsCount + 1;


	var selector = "#obj5153";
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
					window.obj3933_onTap_runningActionsCount = window.obj3933_onTap_runningActionsCount - 1;

if (window.obj3933_onTap_runningActionsCount < 0) {
	window.obj3933_onTap_runningActionsCount = 0;
} else if (window.obj3933_onTap_runningActionsCount == 0) {
	obj3933_onTap_actionGroup1();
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
				window.obj3933_onTap_runningActionsCount = window.obj3933_onTap_runningActionsCount - 1;

if (window.obj3933_onTap_runningActionsCount < 0) {
	window.obj3933_onTap_runningActionsCount = 0;
} else if (window.obj3933_onTap_runningActionsCount == 0) {
	obj3933_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3933_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3933_onTap_activeActionGroupIndex = -1;
		$("#obj3933").trigger("obj3933_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3933) {
				console.warn("de-queueing event obj3933." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3933").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3933_onTap_activeActionGroupIndex = 1;
	







//	action: playMovie
//	target: obj5153 
playMovie_3936();
function playMovie_3936() {
	window.obj3933_onTap_runningActionsCount = obj3933_onTap_runningActionsCount + 1;

	var myVideo = $("#obj5153")[0];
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
		    window.obj3933_onTap_runningActionsCount = window.obj3933_onTap_runningActionsCount - 1;

if (window.obj3933_onTap_runningActionsCount < 0) {
	window.obj3933_onTap_runningActionsCount = 0;
} else if (window.obj3933_onTap_runningActionsCount == 0) {
	obj3933_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj3933_onTap_runningActionsCount = window.obj3933_onTap_runningActionsCount - 1;

if (window.obj3933_onTap_runningActionsCount < 0) {
	window.obj3933_onTap_runningActionsCount = 0;
} else if (window.obj3933_onTap_runningActionsCount == 0) {
	obj3933_onTap_actionGroup2();
}
	}
}






































};
obj3933_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3933_onTap_activeActionGroupIndex = -1;
		$("#obj3933").trigger("obj3933_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3933) {
				console.warn("de-queueing event obj3933." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3933").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3933_onTap_activeActionGroupIndex = 2;
	


//	action: show 
//	selector: #obj3939
(function(){
	window.obj3933_onTap_runningActionsCount = obj3933_onTap_runningActionsCount + 1;


	var selector = "#obj3939";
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
					window.obj3933_onTap_runningActionsCount = window.obj3933_onTap_runningActionsCount - 1;

if (window.obj3933_onTap_runningActionsCount < 0) {
	window.obj3933_onTap_runningActionsCount = 0;
} else if (window.obj3933_onTap_runningActionsCount == 0) {
	obj3933_onTap_actionGroup3();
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
				window.obj3933_onTap_runningActionsCount = window.obj3933_onTap_runningActionsCount - 1;

if (window.obj3933_onTap_runningActionsCount < 0) {
	window.obj3933_onTap_runningActionsCount = 0;
} else if (window.obj3933_onTap_runningActionsCount == 0) {
	obj3933_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3933_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3933_onTap_activeActionGroupIndex = -1;
		$("#obj3933").trigger("obj3933_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3933) {
				console.warn("de-queueing event obj3933." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3933").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3933_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj3933 
hide_3938();
function hide_3938() {
	var selector = "#obj3933";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3933_onTap_runningActionsCount = obj3933_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3933_onTap_runningActionsCount = window.obj3933_onTap_runningActionsCount - 1;

if (window.obj3933_onTap_runningActionsCount < 0) {
	window.obj3933_onTap_runningActionsCount = 0;
} else if (window.obj3933_onTap_runningActionsCount == 0) {
	obj3933_onTap_actionGroup4();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3938(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3933_onTap_runningActionsCount = window.obj3933_onTap_runningActionsCount - 1;

if (window.obj3933_onTap_runningActionsCount < 0) {
	window.obj3933_onTap_runningActionsCount = 0;
} else if (window.obj3933_onTap_runningActionsCount == 0) {
	obj3933_onTap_actionGroup4();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3933_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3933_onTap_activeActionGroupIndex = -1;
		$("#obj3933").trigger("obj3933_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3933) {
				console.warn("de-queueing event obj3933." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3933").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3933_onTap_activeActionGroupIndex = 4;
	














































};
obj3939_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3939_onTap_activeActionGroupIndex = -1;
		$("#obj3939").trigger("obj3939_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3939) {
				console.warn("de-queueing event obj3939." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3939").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3939_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj3933
(function(){
	window.obj3939_onTap_runningActionsCount = obj3939_onTap_runningActionsCount + 1;


	var selector = "#obj3933";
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
					window.obj3939_onTap_runningActionsCount = window.obj3939_onTap_runningActionsCount - 1;

if (window.obj3939_onTap_runningActionsCount < 0) {
	window.obj3939_onTap_runningActionsCount = 0;
} else if (window.obj3939_onTap_runningActionsCount == 0) {
	obj3939_onTap_actionGroup1();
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
				window.obj3939_onTap_runningActionsCount = window.obj3939_onTap_runningActionsCount - 1;

if (window.obj3939_onTap_runningActionsCount < 0) {
	window.obj3939_onTap_runningActionsCount = 0;
} else if (window.obj3939_onTap_runningActionsCount == 0) {
	obj3939_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3939_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3939_onTap_activeActionGroupIndex = -1;
		$("#obj3939").trigger("obj3939_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3939) {
				console.warn("de-queueing event obj3939." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3939").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3939_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj3939 
hide_3942();
function hide_3942() {
	var selector = "#obj3939";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3939_onTap_runningActionsCount = obj3939_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3939_onTap_runningActionsCount = window.obj3939_onTap_runningActionsCount - 1;

if (window.obj3939_onTap_runningActionsCount < 0) {
	window.obj3939_onTap_runningActionsCount = 0;
} else if (window.obj3939_onTap_runningActionsCount == 0) {
	obj3939_onTap_actionGroup2();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3942(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3939_onTap_runningActionsCount = window.obj3939_onTap_runningActionsCount - 1;

if (window.obj3939_onTap_runningActionsCount < 0) {
	window.obj3939_onTap_runningActionsCount = 0;
} else if (window.obj3939_onTap_runningActionsCount == 0) {
	obj3939_onTap_actionGroup2();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3939_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3939_onTap_activeActionGroupIndex = -1;
		$("#obj3939").trigger("obj3939_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3939) {
				console.warn("de-queueing event obj3939." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3939").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3939_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj5153 
hide_3943();
function hide_3943() {
	var selector = "#obj5153";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3939_onTap_runningActionsCount = obj3939_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3939_onTap_runningActionsCount = window.obj3939_onTap_runningActionsCount - 1;

if (window.obj3939_onTap_runningActionsCount < 0) {
	window.obj3939_onTap_runningActionsCount = 0;
} else if (window.obj3939_onTap_runningActionsCount == 0) {
	obj3939_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3943(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3939_onTap_runningActionsCount = window.obj3939_onTap_runningActionsCount - 1;

if (window.obj3939_onTap_runningActionsCount < 0) {
	window.obj3939_onTap_runningActionsCount = 0;
} else if (window.obj3939_onTap_runningActionsCount == 0) {
	obj3939_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}







//	action: stopMovie 
//	target: obj5153 
stopMovie_3944();
function stopMovie_3944() {
	window.obj3939_onTap_runningActionsCount = obj3939_onTap_runningActionsCount + 1;

	var myVideo = $("#obj5153")[0];
	myVideo.pause();
	window.obj3939_onTap_runningActionsCount = window.obj3939_onTap_runningActionsCount - 1;

if (window.obj3939_onTap_runningActionsCount < 0) {
	window.obj3939_onTap_runningActionsCount = 0;
} else if (window.obj3939_onTap_runningActionsCount == 0) {
	obj3939_onTap_actionGroup3();
}
}




































};
obj3939_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3939_onTap_activeActionGroupIndex = -1;
		$("#obj3939").trigger("obj3939_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3939) {
				console.warn("de-queueing event obj3939." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3939").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3939_onTap_activeActionGroupIndex = 3;
	














































};
obj3945_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3945_onTap_activeActionGroupIndex = -1;
		$("#obj3945").trigger("obj3945_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3945) {
				console.warn("de-queueing event obj3945." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3945").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3945_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3966();
function goToPage_3966() {
	window.obj3945_onTap_runningActionsCount = obj3945_onTap_runningActionsCount + 1;

	$("#anchor134")[0].click();
	window.obj3945_onTap_runningActionsCount = window.obj3945_onTap_runningActionsCount - 1;

if (window.obj3945_onTap_runningActionsCount < 0) {
	window.obj3945_onTap_runningActionsCount = 0;
} else if (window.obj3945_onTap_runningActionsCount == 0) {
	obj3945_onTap_actionGroup1();
}
}













































};
obj3945_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3945_onTap_activeActionGroupIndex = -1;
		$("#obj3945").trigger("obj3945_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3945) {
				console.warn("de-queueing event obj3945." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3945").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3945_onTap_activeActionGroupIndex = 1;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		





























































































































































/*
 *
 *   obj3926: Event Touch Down
 *
 */

$("#obj3926").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3926_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3926_onTap is still running");
	return;
}
var obj3926_onTap_runningActionsCount = 0;
var obj3926_onTap_loopCount = 0;
obj3926_onTap_actionGroup0();
});


















/*
 *
 *   obj3928: Event Touch Down
 *
 */

$("#obj3928").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3928_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3928_onTap is still running");
	return;
}
var obj3928_onTap_runningActionsCount = 0;
var obj3928_onTap_loopCount = 0;
obj3928_onTap_actionGroup0();
});


















/*
 *
 *   obj3933: Event Touch Down
 *
 */

$("#obj3933").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3933_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3933_onTap is still running");
	return;
}
var obj3933_onTap_runningActionsCount = 0;
var obj3933_onTap_loopCount = 0;
obj3933_onTap_actionGroup0();
});


















/*
 *
 *   obj3939: Event Touch Down
 *
 */

$("#obj3939").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3939_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3939_onTap is still running");
	return;
}
var obj3939_onTap_runningActionsCount = 0;
var obj3939_onTap_loopCount = 0;
obj3939_onTap_actionGroup0();
});


















/*
 *
 *   obj3945: Event Touch Down
 *
 */

$("#obj3945").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3945_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3945_onTap is still running");
	return;
}
var obj3945_onTap_runningActionsCount = 0;
var obj3945_onTap_loopCount = 0;
obj3945_onTap_actionGroup0();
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
	
$("#obj3952").trigger('SCEventShow');
$("#obj3956").trigger('SCEventShow');
$("#obj4009").trigger('SCEventShow');
$("#obj4485").trigger('SCEventShow');
$("#obj3954").trigger('SCEventShow');
$("#obj3958").trigger('SCEventShow');
$("#obj3924").trigger('SCEventShow');
$("#obj3926").trigger('SCEventShow');
$("#obj3928").trigger('SCEventShow');
$("#obj3933").trigger('SCEventShow');
$("#obj3945").trigger('SCEventShow');
	

});