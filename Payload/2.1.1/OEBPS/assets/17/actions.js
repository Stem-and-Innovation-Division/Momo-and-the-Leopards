pubcoder.projectID = pubcoder.projectID || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.id = pubcoder.project.id || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.title = pubcoder.project.title || "Momo and the Leopards";
pubcoder.page.id = pubcoder.page.id || 3886;
pubcoder.page.title = pubcoder.page.title || "Activity 2 state trueor false foreach word";
pubcoder.page.number = pubcoder.page.number || 17;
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
var obj3908_onTap_activeActionGroupIndex = -1;
var obj3908_onTap_runningActionsCount = 0;
var obj3908_onTap_loopCount = 0;
var obj3889_onTap_activeActionGroupIndex = -1;
var obj3889_onTap_runningActionsCount = 0;
var obj3889_onTap_loopCount = 0;
var obj3891_onTap_activeActionGroupIndex = -1;
var obj3891_onTap_runningActionsCount = 0;
var obj3891_onTap_loopCount = 0;
var obj3896_onTap_activeActionGroupIndex = -1;
var obj3896_onTap_runningActionsCount = 0;
var obj3896_onTap_loopCount = 0;
var obj3902_onTap_activeActionGroupIndex = -1;
var obj3902_onTap_runningActionsCount = 0;
var obj3902_onTap_loopCount = 0;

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
	
(function (){
	const objId = "obj4457";

	const config = {
		appdata: {
			statements: [
    {
        "index": "0",
        "text": "1. The baby leopard is named Momo.",
        "isTrue": false
    },
    {
        "index": "1",
        "text": "2. Mother leopard quietly climbed the tree.",
        "isTrue": true
    },
    {
        "index": "2",
        "text": "3. The monkeys threw sticks at the leopards. ",
        "isTrue": true
    },
    {
        "index": "3",
        "text": "4. Mother leopard wants to wake Momo up.",
        "isTrue": false
    }
]
,
			checksum: "F6F80BC151E8219B4107011A2932D16B",
			assessmentID: "truefalse4457",
			assessmentCategory: ""
		},
		options: {
			randomStatementsToDisplay: 0,
			labelTrue: "True",
			labelFalse: "False",
			revealCorrectAnswers: true,
			correctAnswerAccessibilityLabel : "(Correct Answer)",
			wrongAnswerAccessibilityLabel: "(Wrong Answer)",
			missingAnswerAccessibilityLabel : "(Missing Answer)"
		}
	};
	
	var controller = new SCTrueFalse(objId, config);
	pubcoder.controllers.SCTrueFalse = pubcoder.controllers.SCTrueFalse || {};
	pubcoder.controllers.SCTrueFalse[objId] = controller;
	pubcoder.controllers.all[objId] = controller;
})();
	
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
		
obj3908_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3908_onTap_activeActionGroupIndex = -1;
		$("#obj3908").trigger("obj3908_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3908) {
				console.warn("de-queueing event obj3908." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3908").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3908_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_4008();
function goToPage_4008() {
	window.obj3908_onTap_runningActionsCount = obj3908_onTap_runningActionsCount + 1;

	$("#anchor127")[0].click();
	window.obj3908_onTap_runningActionsCount = window.obj3908_onTap_runningActionsCount - 1;

if (window.obj3908_onTap_runningActionsCount < 0) {
	window.obj3908_onTap_runningActionsCount = 0;
} else if (window.obj3908_onTap_runningActionsCount == 0) {
	obj3908_onTap_actionGroup1();
}
}













































};
obj3908_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3908_onTap_activeActionGroupIndex = -1;
		$("#obj3908").trigger("obj3908_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3908) {
				console.warn("de-queueing event obj3908." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3908").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3908_onTap_activeActionGroupIndex = 1;
	














































};
obj3889_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3889_onTap_activeActionGroupIndex = -1;
		$("#obj3889").trigger("obj3889_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3889) {
				console.warn("de-queueing event obj3889." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3889").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3889_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_4006();
function goToPage_4006() {
	window.obj3889_onTap_runningActionsCount = obj3889_onTap_runningActionsCount + 1;

	$("#anchor128")[0].click();
	window.obj3889_onTap_runningActionsCount = window.obj3889_onTap_runningActionsCount - 1;

if (window.obj3889_onTap_runningActionsCount < 0) {
	window.obj3889_onTap_runningActionsCount = 0;
} else if (window.obj3889_onTap_runningActionsCount == 0) {
	obj3889_onTap_actionGroup1();
}
}













































};
obj3889_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3889_onTap_activeActionGroupIndex = -1;
		$("#obj3889").trigger("obj3889_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3889) {
				console.warn("de-queueing event obj3889." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3889").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3889_onTap_activeActionGroupIndex = 1;
	














































};
obj3891_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3891_onTap_activeActionGroupIndex = -1;
		$("#obj3891").trigger("obj3891_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3891) {
				console.warn("de-queueing event obj3891." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3891").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3891_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_4007();
function goToPage_4007() {
	window.obj3891_onTap_runningActionsCount = obj3891_onTap_runningActionsCount + 1;

	$("#anchor129")[0].click();
	window.obj3891_onTap_runningActionsCount = window.obj3891_onTap_runningActionsCount - 1;

if (window.obj3891_onTap_runningActionsCount < 0) {
	window.obj3891_onTap_runningActionsCount = 0;
} else if (window.obj3891_onTap_runningActionsCount == 0) {
	obj3891_onTap_actionGroup1();
}
}













































};
obj3891_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3891_onTap_activeActionGroupIndex = -1;
		$("#obj3891").trigger("obj3891_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3891) {
				console.warn("de-queueing event obj3891." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3891").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3891_onTap_activeActionGroupIndex = 1;
	














































};
obj3896_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3896_onTap_activeActionGroupIndex = -1;
		$("#obj3896").trigger("obj3896_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3896) {
				console.warn("de-queueing event obj3896." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3896").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3896_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj5150
(function(){
	window.obj3896_onTap_runningActionsCount = obj3896_onTap_runningActionsCount + 1;


	var selector = "#obj5150";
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
					window.obj3896_onTap_runningActionsCount = window.obj3896_onTap_runningActionsCount - 1;

if (window.obj3896_onTap_runningActionsCount < 0) {
	window.obj3896_onTap_runningActionsCount = 0;
} else if (window.obj3896_onTap_runningActionsCount == 0) {
	obj3896_onTap_actionGroup1();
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
				window.obj3896_onTap_runningActionsCount = window.obj3896_onTap_runningActionsCount - 1;

if (window.obj3896_onTap_runningActionsCount < 0) {
	window.obj3896_onTap_runningActionsCount = 0;
} else if (window.obj3896_onTap_runningActionsCount == 0) {
	obj3896_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3896_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3896_onTap_activeActionGroupIndex = -1;
		$("#obj3896").trigger("obj3896_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3896) {
				console.warn("de-queueing event obj3896." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3896").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3896_onTap_activeActionGroupIndex = 1;
	







//	action: playMovie
//	target: obj5150 
playMovie_3899();
function playMovie_3899() {
	window.obj3896_onTap_runningActionsCount = obj3896_onTap_runningActionsCount + 1;

	var myVideo = $("#obj5150")[0];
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
		    window.obj3896_onTap_runningActionsCount = window.obj3896_onTap_runningActionsCount - 1;

if (window.obj3896_onTap_runningActionsCount < 0) {
	window.obj3896_onTap_runningActionsCount = 0;
} else if (window.obj3896_onTap_runningActionsCount == 0) {
	obj3896_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj3896_onTap_runningActionsCount = window.obj3896_onTap_runningActionsCount - 1;

if (window.obj3896_onTap_runningActionsCount < 0) {
	window.obj3896_onTap_runningActionsCount = 0;
} else if (window.obj3896_onTap_runningActionsCount == 0) {
	obj3896_onTap_actionGroup2();
}
	}
}






































};
obj3896_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3896_onTap_activeActionGroupIndex = -1;
		$("#obj3896").trigger("obj3896_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3896) {
				console.warn("de-queueing event obj3896." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3896").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3896_onTap_activeActionGroupIndex = 2;
	


//	action: show 
//	selector: #obj3902
(function(){
	window.obj3896_onTap_runningActionsCount = obj3896_onTap_runningActionsCount + 1;


	var selector = "#obj3902";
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
					window.obj3896_onTap_runningActionsCount = window.obj3896_onTap_runningActionsCount - 1;

if (window.obj3896_onTap_runningActionsCount < 0) {
	window.obj3896_onTap_runningActionsCount = 0;
} else if (window.obj3896_onTap_runningActionsCount == 0) {
	obj3896_onTap_actionGroup3();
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
				window.obj3896_onTap_runningActionsCount = window.obj3896_onTap_runningActionsCount - 1;

if (window.obj3896_onTap_runningActionsCount < 0) {
	window.obj3896_onTap_runningActionsCount = 0;
} else if (window.obj3896_onTap_runningActionsCount == 0) {
	obj3896_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3896_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3896_onTap_activeActionGroupIndex = -1;
		$("#obj3896").trigger("obj3896_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3896) {
				console.warn("de-queueing event obj3896." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3896").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3896_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj3896 
hide_3901();
function hide_3901() {
	var selector = "#obj3896";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3896_onTap_runningActionsCount = obj3896_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3896_onTap_runningActionsCount = window.obj3896_onTap_runningActionsCount - 1;

if (window.obj3896_onTap_runningActionsCount < 0) {
	window.obj3896_onTap_runningActionsCount = 0;
} else if (window.obj3896_onTap_runningActionsCount == 0) {
	obj3896_onTap_actionGroup4();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3901(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3896_onTap_runningActionsCount = window.obj3896_onTap_runningActionsCount - 1;

if (window.obj3896_onTap_runningActionsCount < 0) {
	window.obj3896_onTap_runningActionsCount = 0;
} else if (window.obj3896_onTap_runningActionsCount == 0) {
	obj3896_onTap_actionGroup4();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3896_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3896_onTap_activeActionGroupIndex = -1;
		$("#obj3896").trigger("obj3896_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3896) {
				console.warn("de-queueing event obj3896." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3896").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3896_onTap_activeActionGroupIndex = 4;
	














































};
obj3902_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3902_onTap_activeActionGroupIndex = -1;
		$("#obj3902").trigger("obj3902_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3902) {
				console.warn("de-queueing event obj3902." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3902").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3902_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj3896
(function(){
	window.obj3902_onTap_runningActionsCount = obj3902_onTap_runningActionsCount + 1;


	var selector = "#obj3896";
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
					window.obj3902_onTap_runningActionsCount = window.obj3902_onTap_runningActionsCount - 1;

if (window.obj3902_onTap_runningActionsCount < 0) {
	window.obj3902_onTap_runningActionsCount = 0;
} else if (window.obj3902_onTap_runningActionsCount == 0) {
	obj3902_onTap_actionGroup1();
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
				window.obj3902_onTap_runningActionsCount = window.obj3902_onTap_runningActionsCount - 1;

if (window.obj3902_onTap_runningActionsCount < 0) {
	window.obj3902_onTap_runningActionsCount = 0;
} else if (window.obj3902_onTap_runningActionsCount == 0) {
	obj3902_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3902_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3902_onTap_activeActionGroupIndex = -1;
		$("#obj3902").trigger("obj3902_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3902) {
				console.warn("de-queueing event obj3902." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3902").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3902_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj3902 
hide_3905();
function hide_3905() {
	var selector = "#obj3902";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3902_onTap_runningActionsCount = obj3902_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3902_onTap_runningActionsCount = window.obj3902_onTap_runningActionsCount - 1;

if (window.obj3902_onTap_runningActionsCount < 0) {
	window.obj3902_onTap_runningActionsCount = 0;
} else if (window.obj3902_onTap_runningActionsCount == 0) {
	obj3902_onTap_actionGroup2();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3905(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3902_onTap_runningActionsCount = window.obj3902_onTap_runningActionsCount - 1;

if (window.obj3902_onTap_runningActionsCount < 0) {
	window.obj3902_onTap_runningActionsCount = 0;
} else if (window.obj3902_onTap_runningActionsCount == 0) {
	obj3902_onTap_actionGroup2();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3902_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3902_onTap_activeActionGroupIndex = -1;
		$("#obj3902").trigger("obj3902_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3902) {
				console.warn("de-queueing event obj3902." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3902").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3902_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj5150 
hide_3906();
function hide_3906() {
	var selector = "#obj5150";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3902_onTap_runningActionsCount = obj3902_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3902_onTap_runningActionsCount = window.obj3902_onTap_runningActionsCount - 1;

if (window.obj3902_onTap_runningActionsCount < 0) {
	window.obj3902_onTap_runningActionsCount = 0;
} else if (window.obj3902_onTap_runningActionsCount == 0) {
	obj3902_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3906(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3902_onTap_runningActionsCount = window.obj3902_onTap_runningActionsCount - 1;

if (window.obj3902_onTap_runningActionsCount < 0) {
	window.obj3902_onTap_runningActionsCount = 0;
} else if (window.obj3902_onTap_runningActionsCount == 0) {
	obj3902_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}







//	action: stopMovie 
//	target: obj5150 
stopMovie_3907();
function stopMovie_3907() {
	window.obj3902_onTap_runningActionsCount = obj3902_onTap_runningActionsCount + 1;

	var myVideo = $("#obj5150")[0];
	myVideo.pause();
	window.obj3902_onTap_runningActionsCount = window.obj3902_onTap_runningActionsCount - 1;

if (window.obj3902_onTap_runningActionsCount < 0) {
	window.obj3902_onTap_runningActionsCount = 0;
} else if (window.obj3902_onTap_runningActionsCount == 0) {
	obj3902_onTap_actionGroup3();
}
}




































};
obj3902_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3902_onTap_activeActionGroupIndex = -1;
		$("#obj3902").trigger("obj3902_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3902) {
				console.warn("de-queueing event obj3902." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3902").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3902_onTap_activeActionGroupIndex = 3;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		





























































































































































/*
 *
 *   obj3908: Event Touch Down
 *
 */

$("#obj3908").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3908_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3908_onTap is still running");
	return;
}
var obj3908_onTap_runningActionsCount = 0;
var obj3908_onTap_loopCount = 0;
obj3908_onTap_actionGroup0();
});


















/*
 *
 *   obj3889: Event Touch Down
 *
 */

$("#obj3889").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3889_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3889_onTap is still running");
	return;
}
var obj3889_onTap_runningActionsCount = 0;
var obj3889_onTap_loopCount = 0;
obj3889_onTap_actionGroup0();
});


















/*
 *
 *   obj3891: Event Touch Down
 *
 */

$("#obj3891").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3891_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3891_onTap is still running");
	return;
}
var obj3891_onTap_runningActionsCount = 0;
var obj3891_onTap_loopCount = 0;
obj3891_onTap_actionGroup0();
});


















/*
 *
 *   obj3896: Event Touch Down
 *
 */

$("#obj3896").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3896_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3896_onTap is still running");
	return;
}
var obj3896_onTap_runningActionsCount = 0;
var obj3896_onTap_loopCount = 0;
obj3896_onTap_actionGroup0();
});


















/*
 *
 *   obj3902: Event Touch Down
 *
 */

$("#obj3902").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3902_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3902_onTap is still running");
	return;
}
var obj3902_onTap_runningActionsCount = 0;
var obj3902_onTap_loopCount = 0;
obj3902_onTap_actionGroup0();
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
	
$("#obj3915").trigger('SCEventShow');
$("#obj3919").trigger('SCEventShow');
$("#obj3962").trigger('SCEventShow');
$("#obj4457").trigger('SCEventShow');
$("#obj3917").trigger('SCEventShow');
$("#obj3921").trigger('SCEventShow');
$("#obj3887").trigger('SCEventShow');
$("#obj3908").trigger('SCEventShow');
$("#obj3889").trigger('SCEventShow');
$("#obj3891").trigger('SCEventShow');
$("#obj3896").trigger('SCEventShow');
	

});