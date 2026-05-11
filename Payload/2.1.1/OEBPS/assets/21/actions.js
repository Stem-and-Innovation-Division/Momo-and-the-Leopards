pubcoder.projectID = pubcoder.projectID || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.id = pubcoder.project.id || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.title = pubcoder.project.title || "Momo and the Leopards";
pubcoder.page.id = pubcoder.page.id || 4248;
pubcoder.page.title = pubcoder.page.title || "Glossary night";
pubcoder.page.number = pubcoder.page.number || 21;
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
var obj4286_onTap_activeActionGroupIndex = -1;
var obj4286_onTap_runningActionsCount = 0;
var obj4286_onTap_loopCount = 0;
var obj4272_onTap_activeActionGroupIndex = -1;
var obj4272_onTap_runningActionsCount = 0;
var obj4272_onTap_loopCount = 0;
var obj4251_onTap_activeActionGroupIndex = -1;
var obj4251_onTap_runningActionsCount = 0;
var obj4251_onTap_loopCount = 0;
var obj4254_onTap_activeActionGroupIndex = -1;
var obj4254_onTap_runningActionsCount = 0;
var obj4254_onTap_loopCount = 0;
var obj4260_onTap_activeActionGroupIndex = -1;
var obj4260_onTap_runningActionsCount = 0;
var obj4260_onTap_loopCount = 0;
var obj4266_onTap_activeActionGroupIndex = -1;
var obj4266_onTap_runningActionsCount = 0;
var obj4266_onTap_loopCount = 0;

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
		
obj4286_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4286_onTap_activeActionGroupIndex = -1;
		$("#obj4286").trigger("obj4286_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4286) {
				console.warn("de-queueing event obj4286." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4286").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4286_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_4452();
function goToPage_4452() {
	window.obj4286_onTap_runningActionsCount = obj4286_onTap_runningActionsCount + 1;

	$("#anchor151")[0].click();
	window.obj4286_onTap_runningActionsCount = window.obj4286_onTap_runningActionsCount - 1;

if (window.obj4286_onTap_runningActionsCount < 0) {
	window.obj4286_onTap_runningActionsCount = 0;
} else if (window.obj4286_onTap_runningActionsCount == 0) {
	obj4286_onTap_actionGroup1();
}
}













































};
obj4286_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj4286_onTap_activeActionGroupIndex = -1;
		$("#obj4286").trigger("obj4286_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4286) {
				console.warn("de-queueing event obj4286." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4286").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4286_onTap_activeActionGroupIndex = 1;
	














































};
obj4272_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4272_onTap_activeActionGroupIndex = -1;
		$("#obj4272").trigger("obj4272_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4272) {
				console.warn("de-queueing event obj4272." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4272").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4272_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_4275();
function goToPage_4275() {
	window.obj4272_onTap_runningActionsCount = obj4272_onTap_runningActionsCount + 1;

	$("#anchor153")[0].click();
	window.obj4272_onTap_runningActionsCount = window.obj4272_onTap_runningActionsCount - 1;

if (window.obj4272_onTap_runningActionsCount < 0) {
	window.obj4272_onTap_runningActionsCount = 0;
} else if (window.obj4272_onTap_runningActionsCount == 0) {
	obj4272_onTap_actionGroup1();
}
}













































};
obj4272_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj4272_onTap_activeActionGroupIndex = -1;
		$("#obj4272").trigger("obj4272_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4272) {
				console.warn("de-queueing event obj4272." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4272").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4272_onTap_activeActionGroupIndex = 1;
	














































};
obj4251_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4251_onTap_activeActionGroupIndex = -1;
		$("#obj4251").trigger("obj4251_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4251) {
				console.warn("de-queueing event obj4251." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4251").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4251_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_4253();
function goToPage_4253() {
	window.obj4251_onTap_runningActionsCount = obj4251_onTap_runningActionsCount + 1;

	$("#anchor154")[0].click();
	window.obj4251_onTap_runningActionsCount = window.obj4251_onTap_runningActionsCount - 1;

if (window.obj4251_onTap_runningActionsCount < 0) {
	window.obj4251_onTap_runningActionsCount = 0;
} else if (window.obj4251_onTap_runningActionsCount == 0) {
	obj4251_onTap_actionGroup1();
}
}













































};
obj4251_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj4251_onTap_activeActionGroupIndex = -1;
		$("#obj4251").trigger("obj4251_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4251) {
				console.warn("de-queueing event obj4251." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4251").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4251_onTap_activeActionGroupIndex = 1;
	














































};
obj4254_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4254_onTap_activeActionGroupIndex = -1;
		$("#obj4254").trigger("obj4254_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4254) {
				console.warn("de-queueing event obj4254." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4254").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4254_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_4256();
function goToPage_4256() {
	window.obj4254_onTap_runningActionsCount = obj4254_onTap_runningActionsCount + 1;

	$("#anchor155")[0].click();
	window.obj4254_onTap_runningActionsCount = window.obj4254_onTap_runningActionsCount - 1;

if (window.obj4254_onTap_runningActionsCount < 0) {
	window.obj4254_onTap_runningActionsCount = 0;
} else if (window.obj4254_onTap_runningActionsCount == 0) {
	obj4254_onTap_actionGroup1();
}
}













































};
obj4254_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj4254_onTap_activeActionGroupIndex = -1;
		$("#obj4254").trigger("obj4254_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4254) {
				console.warn("de-queueing event obj4254." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4254").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4254_onTap_activeActionGroupIndex = 1;
	














































};
obj4260_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4260_onTap_activeActionGroupIndex = -1;
		$("#obj4260").trigger("obj4260_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4260) {
				console.warn("de-queueing event obj4260." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4260").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4260_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj5162
(function(){
	window.obj4260_onTap_runningActionsCount = obj4260_onTap_runningActionsCount + 1;


	var selector = "#obj5162";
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
					window.obj4260_onTap_runningActionsCount = window.obj4260_onTap_runningActionsCount - 1;

if (window.obj4260_onTap_runningActionsCount < 0) {
	window.obj4260_onTap_runningActionsCount = 0;
} else if (window.obj4260_onTap_runningActionsCount == 0) {
	obj4260_onTap_actionGroup1();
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
				window.obj4260_onTap_runningActionsCount = window.obj4260_onTap_runningActionsCount - 1;

if (window.obj4260_onTap_runningActionsCount < 0) {
	window.obj4260_onTap_runningActionsCount = 0;
} else if (window.obj4260_onTap_runningActionsCount == 0) {
	obj4260_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj4260_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4260_onTap_activeActionGroupIndex = -1;
		$("#obj4260").trigger("obj4260_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4260) {
				console.warn("de-queueing event obj4260." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4260").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4260_onTap_activeActionGroupIndex = 1;
	







//	action: playMovie
//	target: obj5162 
playMovie_4263();
function playMovie_4263() {
	window.obj4260_onTap_runningActionsCount = obj4260_onTap_runningActionsCount + 1;

	var myVideo = $("#obj5162")[0];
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
		    window.obj4260_onTap_runningActionsCount = window.obj4260_onTap_runningActionsCount - 1;

if (window.obj4260_onTap_runningActionsCount < 0) {
	window.obj4260_onTap_runningActionsCount = 0;
} else if (window.obj4260_onTap_runningActionsCount == 0) {
	obj4260_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj4260_onTap_runningActionsCount = window.obj4260_onTap_runningActionsCount - 1;

if (window.obj4260_onTap_runningActionsCount < 0) {
	window.obj4260_onTap_runningActionsCount = 0;
} else if (window.obj4260_onTap_runningActionsCount == 0) {
	obj4260_onTap_actionGroup2();
}
	}
}






































};
obj4260_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4260_onTap_activeActionGroupIndex = -1;
		$("#obj4260").trigger("obj4260_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4260) {
				console.warn("de-queueing event obj4260." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4260").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4260_onTap_activeActionGroupIndex = 2;
	


//	action: show 
//	selector: #obj4266
(function(){
	window.obj4260_onTap_runningActionsCount = obj4260_onTap_runningActionsCount + 1;


	var selector = "#obj4266";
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
					window.obj4260_onTap_runningActionsCount = window.obj4260_onTap_runningActionsCount - 1;

if (window.obj4260_onTap_runningActionsCount < 0) {
	window.obj4260_onTap_runningActionsCount = 0;
} else if (window.obj4260_onTap_runningActionsCount == 0) {
	obj4260_onTap_actionGroup3();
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
				window.obj4260_onTap_runningActionsCount = window.obj4260_onTap_runningActionsCount - 1;

if (window.obj4260_onTap_runningActionsCount < 0) {
	window.obj4260_onTap_runningActionsCount = 0;
} else if (window.obj4260_onTap_runningActionsCount == 0) {
	obj4260_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj4260_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4260_onTap_activeActionGroupIndex = -1;
		$("#obj4260").trigger("obj4260_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4260) {
				console.warn("de-queueing event obj4260." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4260").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4260_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj4260 
hide_4265();
function hide_4265() {
	var selector = "#obj4260";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj4260_onTap_runningActionsCount = obj4260_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj4260_onTap_runningActionsCount = window.obj4260_onTap_runningActionsCount - 1;

if (window.obj4260_onTap_runningActionsCount < 0) {
	window.obj4260_onTap_runningActionsCount = 0;
} else if (window.obj4260_onTap_runningActionsCount == 0) {
	obj4260_onTap_actionGroup4();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_4265(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj4260_onTap_runningActionsCount = window.obj4260_onTap_runningActionsCount - 1;

if (window.obj4260_onTap_runningActionsCount < 0) {
	window.obj4260_onTap_runningActionsCount = 0;
} else if (window.obj4260_onTap_runningActionsCount == 0) {
	obj4260_onTap_actionGroup4();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj4260_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj4260_onTap_activeActionGroupIndex = -1;
		$("#obj4260").trigger("obj4260_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4260) {
				console.warn("de-queueing event obj4260." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4260").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4260_onTap_activeActionGroupIndex = 4;
	














































};
obj4266_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4266_onTap_activeActionGroupIndex = -1;
		$("#obj4266").trigger("obj4266_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4266) {
				console.warn("de-queueing event obj4266." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4266").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4266_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj4260
(function(){
	window.obj4266_onTap_runningActionsCount = obj4266_onTap_runningActionsCount + 1;


	var selector = "#obj4260";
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
					window.obj4266_onTap_runningActionsCount = window.obj4266_onTap_runningActionsCount - 1;

if (window.obj4266_onTap_runningActionsCount < 0) {
	window.obj4266_onTap_runningActionsCount = 0;
} else if (window.obj4266_onTap_runningActionsCount == 0) {
	obj4266_onTap_actionGroup1();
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
				window.obj4266_onTap_runningActionsCount = window.obj4266_onTap_runningActionsCount - 1;

if (window.obj4266_onTap_runningActionsCount < 0) {
	window.obj4266_onTap_runningActionsCount = 0;
} else if (window.obj4266_onTap_runningActionsCount == 0) {
	obj4266_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj4266_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4266_onTap_activeActionGroupIndex = -1;
		$("#obj4266").trigger("obj4266_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4266) {
				console.warn("de-queueing event obj4266." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4266").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4266_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj4266 
hide_4269();
function hide_4269() {
	var selector = "#obj4266";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj4266_onTap_runningActionsCount = obj4266_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj4266_onTap_runningActionsCount = window.obj4266_onTap_runningActionsCount - 1;

if (window.obj4266_onTap_runningActionsCount < 0) {
	window.obj4266_onTap_runningActionsCount = 0;
} else if (window.obj4266_onTap_runningActionsCount == 0) {
	obj4266_onTap_actionGroup2();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_4269(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj4266_onTap_runningActionsCount = window.obj4266_onTap_runningActionsCount - 1;

if (window.obj4266_onTap_runningActionsCount < 0) {
	window.obj4266_onTap_runningActionsCount = 0;
} else if (window.obj4266_onTap_runningActionsCount == 0) {
	obj4266_onTap_actionGroup2();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj4266_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4266_onTap_activeActionGroupIndex = -1;
		$("#obj4266").trigger("obj4266_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4266) {
				console.warn("de-queueing event obj4266." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4266").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4266_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj5162 
hide_4270();
function hide_4270() {
	var selector = "#obj5162";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj4266_onTap_runningActionsCount = obj4266_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj4266_onTap_runningActionsCount = window.obj4266_onTap_runningActionsCount - 1;

if (window.obj4266_onTap_runningActionsCount < 0) {
	window.obj4266_onTap_runningActionsCount = 0;
} else if (window.obj4266_onTap_runningActionsCount == 0) {
	obj4266_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_4270(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj4266_onTap_runningActionsCount = window.obj4266_onTap_runningActionsCount - 1;

if (window.obj4266_onTap_runningActionsCount < 0) {
	window.obj4266_onTap_runningActionsCount = 0;
} else if (window.obj4266_onTap_runningActionsCount == 0) {
	obj4266_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}







//	action: stopMovie 
//	target: obj5162 
stopMovie_4271();
function stopMovie_4271() {
	window.obj4266_onTap_runningActionsCount = obj4266_onTap_runningActionsCount + 1;

	var myVideo = $("#obj5162")[0];
	myVideo.pause();
	window.obj4266_onTap_runningActionsCount = window.obj4266_onTap_runningActionsCount - 1;

if (window.obj4266_onTap_runningActionsCount < 0) {
	window.obj4266_onTap_runningActionsCount = 0;
} else if (window.obj4266_onTap_runningActionsCount == 0) {
	obj4266_onTap_actionGroup3();
}
}




































};
obj4266_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj4266_onTap_activeActionGroupIndex = -1;
		$("#obj4266").trigger("obj4266_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4266) {
				console.warn("de-queueing event obj4266." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4266").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4266_onTap_activeActionGroupIndex = 3;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		






























































/*
 *
 *   obj4286: Event Touch Down
 *
 */

$("#obj4286").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj4286_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj4286_onTap is still running");
	return;
}
var obj4286_onTap_runningActionsCount = 0;
var obj4286_onTap_loopCount = 0;
obj4286_onTap_actionGroup0();
});

















































































































/*
 *
 *   obj4272: Event Touch Down
 *
 */

$("#obj4272").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj4272_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj4272_onTap is still running");
	return;
}
var obj4272_onTap_runningActionsCount = 0;
var obj4272_onTap_loopCount = 0;
obj4272_onTap_actionGroup0();
});


















/*
 *
 *   obj4251: Event Touch Down
 *
 */

$("#obj4251").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj4251_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj4251_onTap is still running");
	return;
}
var obj4251_onTap_runningActionsCount = 0;
var obj4251_onTap_loopCount = 0;
obj4251_onTap_actionGroup0();
});


















/*
 *
 *   obj4254: Event Touch Down
 *
 */

$("#obj4254").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj4254_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj4254_onTap is still running");
	return;
}
var obj4254_onTap_runningActionsCount = 0;
var obj4254_onTap_loopCount = 0;
obj4254_onTap_actionGroup0();
});





































/*
 *
 *   obj4260: Event Touch Down
 *
 */

$("#obj4260").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj4260_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj4260_onTap is still running");
	return;
}
var obj4260_onTap_runningActionsCount = 0;
var obj4260_onTap_loopCount = 0;
obj4260_onTap_actionGroup0();
});


















/*
 *
 *   obj4266: Event Touch Down
 *
 */

$("#obj4266").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj4266_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj4266_onTap is still running");
	return;
}
var obj4266_onTap_runningActionsCount = 0;
var obj4266_onTap_loopCount = 0;
obj4266_onTap_actionGroup0();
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
	
$("#obj4276").trigger('SCEventShow');
$("#obj4280").trigger('SCEventShow');
$("#obj4284").trigger('SCEventShow');
$("#obj4286").trigger('SCEventShow');
$("#obj6644").trigger('SCEventShow');
$("#obj4278").trigger('SCEventShow');
$("#obj4282").trigger('SCEventShow');
$("#obj4249").trigger('SCEventShow');
$("#obj4272").trigger('SCEventShow');
$("#obj4251").trigger('SCEventShow');
$("#obj4254").trigger('SCEventShow');
$("#obj4257").trigger('SCEventShow');
$("#obj4260").trigger('SCEventShow');
	

});