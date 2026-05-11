pubcoder.projectID = pubcoder.projectID || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.id = pubcoder.project.id || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.title = pubcoder.project.title || "Momo and the Leopards";
pubcoder.page.id = pubcoder.page.id || 3967;
pubcoder.page.title = pubcoder.page.title || "Activity 4 match picture with word";
pubcoder.page.number = pubcoder.page.number || 19;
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
var obj6155_onTap_activeActionGroupIndex = -1;
var obj6155_onTap_runningActionsCount = 0;
var obj6155_onTap_loopCount = 0;
var obj3970_onTap_activeActionGroupIndex = -1;
var obj3970_onTap_runningActionsCount = 0;
var obj3970_onTap_loopCount = 0;
var obj3973_onTap_activeActionGroupIndex = -1;
var obj3973_onTap_runningActionsCount = 0;
var obj3973_onTap_loopCount = 0;
var obj3979_onTap_activeActionGroupIndex = -1;
var obj3979_onTap_runningActionsCount = 0;
var obj3979_onTap_loopCount = 0;
var obj3985_onTap_activeActionGroupIndex = -1;
var obj3985_onTap_runningActionsCount = 0;
var obj3985_onTap_loopCount = 0;
var obj3991_onTap_activeActionGroupIndex = -1;
var obj3991_onTap_runningActionsCount = 0;
var obj3991_onTap_loopCount = 0;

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
	
(function () {
	const objId = "obj4507";

	const config = {
		appdata: {
			pairs: [
    {
        "index": 0,
        "word": "Monkey",
        "picture": "../images/Avtivity-4-monkey.jpg"
    },
    {
        "index": 1,
        "word": "Leopards",
        "picture": "../images/Avtivity-4-leopard.jpg"
    },
    {
        "index": 2,
        "word": "Branch",
        "picture": "../images/Avtivity-4-Branch.png"
    }
]
,
			checksum: "CC135E64085CD1AD84756FDCC1BFDDDB",
			assessmentID: "matchWordWithPicture4507",
			assessmentCategory: ""
		},
		options: {
			title: "",
			randomPairsToDisplay: 0,
			wordsPosition: "bottom",
			revealCorrectMatches: true,
			autosave: true
		}
	};

	var controller = new SCMatchWordWithPicture(objId, config);
	pubcoder.controllers.SCMatchWordWithPicture = pubcoder.controllers.SCMatchWordWithPicture || {};
	pubcoder.controllers.SCMatchWordWithPicture[objId] = controller;
	pubcoder.controllers.all[objId] = controller;
})();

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
		
obj6155_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj6155_onTap_activeActionGroupIndex = -1;
		$("#obj6155").trigger("obj6155_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 6155) {
				console.warn("de-queueing event obj6155." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj6155").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj6155_onTap_activeActionGroupIndex = 0;
	





























//	action: Run JavaScript
runjs_6157();
function runjs_6157() {
	window.obj6155_onTap_runningActionsCount = obj6155_onTap_runningActionsCount + 1;


	pubcoder.controllers.SCMatchWordWithPicture["obj4507"].reset(); 
	
	setTimeout(function() {
		window.obj6155_onTap_runningActionsCount = window.obj6155_onTap_runningActionsCount - 1;

if (window.obj6155_onTap_runningActionsCount < 0) {
	window.obj6155_onTap_runningActionsCount = 0;
} else if (window.obj6155_onTap_runningActionsCount == 0) {
	obj6155_onTap_actionGroup1();
}
	}, 1);
}

















};
obj6155_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj6155_onTap_activeActionGroupIndex = -1;
		$("#obj6155").trigger("obj6155_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 6155) {
				console.warn("de-queueing event obj6155." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj6155").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj6155_onTap_activeActionGroupIndex = 1;
	














































};
obj3970_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3970_onTap_activeActionGroupIndex = -1;
		$("#obj3970").trigger("obj3970_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3970) {
				console.warn("de-queueing event obj3970." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3970").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3970_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3972();
function goToPage_3972() {
	window.obj3970_onTap_runningActionsCount = obj3970_onTap_runningActionsCount + 1;

	$("#anchor140")[0].click();
	window.obj3970_onTap_runningActionsCount = window.obj3970_onTap_runningActionsCount - 1;

if (window.obj3970_onTap_runningActionsCount < 0) {
	window.obj3970_onTap_runningActionsCount = 0;
} else if (window.obj3970_onTap_runningActionsCount == 0) {
	obj3970_onTap_actionGroup1();
}
}













































};
obj3970_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3970_onTap_activeActionGroupIndex = -1;
		$("#obj3970").trigger("obj3970_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3970) {
				console.warn("de-queueing event obj3970." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3970").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3970_onTap_activeActionGroupIndex = 1;
	














































};
obj3973_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3973_onTap_activeActionGroupIndex = -1;
		$("#obj3973").trigger("obj3973_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3973) {
				console.warn("de-queueing event obj3973." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3973").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3973_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3975();
function goToPage_3975() {
	window.obj3973_onTap_runningActionsCount = obj3973_onTap_runningActionsCount + 1;

	$("#anchor141")[0].click();
	window.obj3973_onTap_runningActionsCount = window.obj3973_onTap_runningActionsCount - 1;

if (window.obj3973_onTap_runningActionsCount < 0) {
	window.obj3973_onTap_runningActionsCount = 0;
} else if (window.obj3973_onTap_runningActionsCount == 0) {
	obj3973_onTap_actionGroup1();
}
}













































};
obj3973_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3973_onTap_activeActionGroupIndex = -1;
		$("#obj3973").trigger("obj3973_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3973) {
				console.warn("de-queueing event obj3973." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3973").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3973_onTap_activeActionGroupIndex = 1;
	














































};
obj3979_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3979_onTap_activeActionGroupIndex = -1;
		$("#obj3979").trigger("obj3979_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3979) {
				console.warn("de-queueing event obj3979." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3979").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3979_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj5156
(function(){
	window.obj3979_onTap_runningActionsCount = obj3979_onTap_runningActionsCount + 1;


	var selector = "#obj5156";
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
					window.obj3979_onTap_runningActionsCount = window.obj3979_onTap_runningActionsCount - 1;

if (window.obj3979_onTap_runningActionsCount < 0) {
	window.obj3979_onTap_runningActionsCount = 0;
} else if (window.obj3979_onTap_runningActionsCount == 0) {
	obj3979_onTap_actionGroup1();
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
				window.obj3979_onTap_runningActionsCount = window.obj3979_onTap_runningActionsCount - 1;

if (window.obj3979_onTap_runningActionsCount < 0) {
	window.obj3979_onTap_runningActionsCount = 0;
} else if (window.obj3979_onTap_runningActionsCount == 0) {
	obj3979_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3979_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3979_onTap_activeActionGroupIndex = -1;
		$("#obj3979").trigger("obj3979_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3979) {
				console.warn("de-queueing event obj3979." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3979").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3979_onTap_activeActionGroupIndex = 1;
	







//	action: playMovie
//	target: obj5156 
playMovie_3982();
function playMovie_3982() {
	window.obj3979_onTap_runningActionsCount = obj3979_onTap_runningActionsCount + 1;

	var myVideo = $("#obj5156")[0];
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
		    window.obj3979_onTap_runningActionsCount = window.obj3979_onTap_runningActionsCount - 1;

if (window.obj3979_onTap_runningActionsCount < 0) {
	window.obj3979_onTap_runningActionsCount = 0;
} else if (window.obj3979_onTap_runningActionsCount == 0) {
	obj3979_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj3979_onTap_runningActionsCount = window.obj3979_onTap_runningActionsCount - 1;

if (window.obj3979_onTap_runningActionsCount < 0) {
	window.obj3979_onTap_runningActionsCount = 0;
} else if (window.obj3979_onTap_runningActionsCount == 0) {
	obj3979_onTap_actionGroup2();
}
	}
}






































};
obj3979_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3979_onTap_activeActionGroupIndex = -1;
		$("#obj3979").trigger("obj3979_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3979) {
				console.warn("de-queueing event obj3979." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3979").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3979_onTap_activeActionGroupIndex = 2;
	


//	action: show 
//	selector: #obj3985
(function(){
	window.obj3979_onTap_runningActionsCount = obj3979_onTap_runningActionsCount + 1;


	var selector = "#obj3985";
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
					window.obj3979_onTap_runningActionsCount = window.obj3979_onTap_runningActionsCount - 1;

if (window.obj3979_onTap_runningActionsCount < 0) {
	window.obj3979_onTap_runningActionsCount = 0;
} else if (window.obj3979_onTap_runningActionsCount == 0) {
	obj3979_onTap_actionGroup3();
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
				window.obj3979_onTap_runningActionsCount = window.obj3979_onTap_runningActionsCount - 1;

if (window.obj3979_onTap_runningActionsCount < 0) {
	window.obj3979_onTap_runningActionsCount = 0;
} else if (window.obj3979_onTap_runningActionsCount == 0) {
	obj3979_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3979_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3979_onTap_activeActionGroupIndex = -1;
		$("#obj3979").trigger("obj3979_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3979) {
				console.warn("de-queueing event obj3979." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3979").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3979_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj3979 
hide_3984();
function hide_3984() {
	var selector = "#obj3979";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3979_onTap_runningActionsCount = obj3979_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3979_onTap_runningActionsCount = window.obj3979_onTap_runningActionsCount - 1;

if (window.obj3979_onTap_runningActionsCount < 0) {
	window.obj3979_onTap_runningActionsCount = 0;
} else if (window.obj3979_onTap_runningActionsCount == 0) {
	obj3979_onTap_actionGroup4();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3984(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3979_onTap_runningActionsCount = window.obj3979_onTap_runningActionsCount - 1;

if (window.obj3979_onTap_runningActionsCount < 0) {
	window.obj3979_onTap_runningActionsCount = 0;
} else if (window.obj3979_onTap_runningActionsCount == 0) {
	obj3979_onTap_actionGroup4();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3979_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3979_onTap_activeActionGroupIndex = -1;
		$("#obj3979").trigger("obj3979_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3979) {
				console.warn("de-queueing event obj3979." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3979").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3979_onTap_activeActionGroupIndex = 4;
	














































};
obj3985_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3985_onTap_activeActionGroupIndex = -1;
		$("#obj3985").trigger("obj3985_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3985) {
				console.warn("de-queueing event obj3985." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3985").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3985_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj3979
(function(){
	window.obj3985_onTap_runningActionsCount = obj3985_onTap_runningActionsCount + 1;


	var selector = "#obj3979";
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
					window.obj3985_onTap_runningActionsCount = window.obj3985_onTap_runningActionsCount - 1;

if (window.obj3985_onTap_runningActionsCount < 0) {
	window.obj3985_onTap_runningActionsCount = 0;
} else if (window.obj3985_onTap_runningActionsCount == 0) {
	obj3985_onTap_actionGroup1();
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
				window.obj3985_onTap_runningActionsCount = window.obj3985_onTap_runningActionsCount - 1;

if (window.obj3985_onTap_runningActionsCount < 0) {
	window.obj3985_onTap_runningActionsCount = 0;
} else if (window.obj3985_onTap_runningActionsCount == 0) {
	obj3985_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj3985_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3985_onTap_activeActionGroupIndex = -1;
		$("#obj3985").trigger("obj3985_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3985) {
				console.warn("de-queueing event obj3985." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3985").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3985_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj3985 
hide_3988();
function hide_3988() {
	var selector = "#obj3985";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3985_onTap_runningActionsCount = obj3985_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3985_onTap_runningActionsCount = window.obj3985_onTap_runningActionsCount - 1;

if (window.obj3985_onTap_runningActionsCount < 0) {
	window.obj3985_onTap_runningActionsCount = 0;
} else if (window.obj3985_onTap_runningActionsCount == 0) {
	obj3985_onTap_actionGroup2();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3988(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3985_onTap_runningActionsCount = window.obj3985_onTap_runningActionsCount - 1;

if (window.obj3985_onTap_runningActionsCount < 0) {
	window.obj3985_onTap_runningActionsCount = 0;
} else if (window.obj3985_onTap_runningActionsCount == 0) {
	obj3985_onTap_actionGroup2();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj3985_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3985_onTap_activeActionGroupIndex = -1;
		$("#obj3985").trigger("obj3985_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3985) {
				console.warn("de-queueing event obj3985." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3985").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3985_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj5156 
hide_3989();
function hide_3989() {
	var selector = "#obj5156";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3985_onTap_runningActionsCount = obj3985_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3985_onTap_runningActionsCount = window.obj3985_onTap_runningActionsCount - 1;

if (window.obj3985_onTap_runningActionsCount < 0) {
	window.obj3985_onTap_runningActionsCount = 0;
} else if (window.obj3985_onTap_runningActionsCount == 0) {
	obj3985_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3989(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3985_onTap_runningActionsCount = window.obj3985_onTap_runningActionsCount - 1;

if (window.obj3985_onTap_runningActionsCount < 0) {
	window.obj3985_onTap_runningActionsCount = 0;
} else if (window.obj3985_onTap_runningActionsCount == 0) {
	obj3985_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}







//	action: stopMovie 
//	target: obj5156 
stopMovie_3990();
function stopMovie_3990() {
	window.obj3985_onTap_runningActionsCount = obj3985_onTap_runningActionsCount + 1;

	var myVideo = $("#obj5156")[0];
	myVideo.pause();
	window.obj3985_onTap_runningActionsCount = window.obj3985_onTap_runningActionsCount - 1;

if (window.obj3985_onTap_runningActionsCount < 0) {
	window.obj3985_onTap_runningActionsCount = 0;
} else if (window.obj3985_onTap_runningActionsCount == 0) {
	obj3985_onTap_actionGroup3();
}
}




































};
obj3985_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3985_onTap_activeActionGroupIndex = -1;
		$("#obj3985").trigger("obj3985_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3985) {
				console.warn("de-queueing event obj3985." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3985").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3985_onTap_activeActionGroupIndex = 3;
	














































};
obj3991_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3991_onTap_activeActionGroupIndex = -1;
		$("#obj3991").trigger("obj3991_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3991) {
				console.warn("de-queueing event obj3991." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3991").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3991_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3994();
function goToPage_3994() {
	window.obj3991_onTap_runningActionsCount = obj3991_onTap_runningActionsCount + 1;

	$("#anchor142")[0].click();
	window.obj3991_onTap_runningActionsCount = window.obj3991_onTap_runningActionsCount - 1;

if (window.obj3991_onTap_runningActionsCount < 0) {
	window.obj3991_onTap_runningActionsCount = 0;
} else if (window.obj3991_onTap_runningActionsCount == 0) {
	obj3991_onTap_actionGroup1();
}
}













































};
obj3991_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3991_onTap_activeActionGroupIndex = -1;
		$("#obj3991").trigger("obj3991_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3991) {
				console.warn("de-queueing event obj3991." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3991").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3991_onTap_activeActionGroupIndex = 1;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		










































































































































/*
 *
 *   obj6155: Event Touch Down
 *
 */

$("#obj6155").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj6155_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj6155_onTap is still running");
	return;
}
var obj6155_onTap_runningActionsCount = 0;
var obj6155_onTap_loopCount = 0;
obj6155_onTap_actionGroup0();
});





































/*
 *
 *   obj3970: Event Touch Down
 *
 */

$("#obj3970").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3970_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3970_onTap is still running");
	return;
}
var obj3970_onTap_runningActionsCount = 0;
var obj3970_onTap_loopCount = 0;
obj3970_onTap_actionGroup0();
});


















/*
 *
 *   obj3973: Event Touch Down
 *
 */

$("#obj3973").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3973_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3973_onTap is still running");
	return;
}
var obj3973_onTap_runningActionsCount = 0;
var obj3973_onTap_loopCount = 0;
obj3973_onTap_actionGroup0();
});


















/*
 *
 *   obj3979: Event Touch Down
 *
 */

$("#obj3979").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3979_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3979_onTap is still running");
	return;
}
var obj3979_onTap_runningActionsCount = 0;
var obj3979_onTap_loopCount = 0;
obj3979_onTap_actionGroup0();
});


















/*
 *
 *   obj3985: Event Touch Down
 *
 */

$("#obj3985").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3985_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3985_onTap is still running");
	return;
}
var obj3985_onTap_runningActionsCount = 0;
var obj3985_onTap_loopCount = 0;
obj3985_onTap_actionGroup0();
});


















/*
 *
 *   obj3991: Event Touch Down
 *
 */

$("#obj3991").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj3991_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3991_onTap is still running");
	return;
}
var obj3991_onTap_runningActionsCount = 0;
var obj3991_onTap_loopCount = 0;
obj3991_onTap_actionGroup0();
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
	
$("#obj3995").trigger('SCEventShow');
$("#obj3999").trigger('SCEventShow');
$("#obj4013").trigger('SCEventShow');
$("#obj4507").trigger('SCEventShow');
$("#obj3997").trigger('SCEventShow');
$("#obj4001").trigger('SCEventShow');
$("#obj6155").trigger('SCEventShow');
$("#obj3968").trigger('SCEventShow');
$("#obj3970").trigger('SCEventShow');
$("#obj3973").trigger('SCEventShow');
$("#obj3979").trigger('SCEventShow');
$("#obj3991").trigger('SCEventShow');
	

});