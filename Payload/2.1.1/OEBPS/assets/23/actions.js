pubcoder.projectID = pubcoder.projectID || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.id = pubcoder.project.id || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.title = pubcoder.project.title || "Momo and the Leopards";
pubcoder.page.id = pubcoder.page.id || 4328;
pubcoder.page.title = pubcoder.page.title || "Glossary climbed";
pubcoder.page.number = pubcoder.page.number || 23;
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
var obj4366_onTap_activeActionGroupIndex = -1;
var obj4366_onTap_runningActionsCount = 0;
var obj4366_onTap_loopCount = 0;
var obj4331_onTap_activeActionGroupIndex = -1;
var obj4331_onTap_runningActionsCount = 0;
var obj4331_onTap_loopCount = 0;
var obj4334_onTap_activeActionGroupIndex = -1;
var obj4334_onTap_runningActionsCount = 0;
var obj4334_onTap_loopCount = 0;
var obj4340_onTap_activeActionGroupIndex = -1;
var obj4340_onTap_runningActionsCount = 0;
var obj4340_onTap_loopCount = 0;
var obj4346_onTap_activeActionGroupIndex = -1;
var obj4346_onTap_runningActionsCount = 0;
var obj4346_onTap_loopCount = 0;
var obj4352_onTap_activeActionGroupIndex = -1;
var obj4352_onTap_runningActionsCount = 0;
var obj4352_onTap_loopCount = 0;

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
		
obj4366_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4366_onTap_activeActionGroupIndex = -1;
		$("#obj4366").trigger("obj4366_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4366) {
				console.warn("de-queueing event obj4366." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4366").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4366_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_4454();
function goToPage_4454() {
	window.obj4366_onTap_runningActionsCount = obj4366_onTap_runningActionsCount + 1;

	$("#anchor165")[0].click();
	window.obj4366_onTap_runningActionsCount = window.obj4366_onTap_runningActionsCount - 1;

if (window.obj4366_onTap_runningActionsCount < 0) {
	window.obj4366_onTap_runningActionsCount = 0;
} else if (window.obj4366_onTap_runningActionsCount == 0) {
	obj4366_onTap_actionGroup1();
}
}













































};
obj4366_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj4366_onTap_activeActionGroupIndex = -1;
		$("#obj4366").trigger("obj4366_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4366) {
				console.warn("de-queueing event obj4366." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4366").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4366_onTap_activeActionGroupIndex = 1;
	














































};
obj4331_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4331_onTap_activeActionGroupIndex = -1;
		$("#obj4331").trigger("obj4331_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4331) {
				console.warn("de-queueing event obj4331." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4331").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4331_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_4333();
function goToPage_4333() {
	window.obj4331_onTap_runningActionsCount = obj4331_onTap_runningActionsCount + 1;

	$("#anchor167")[0].click();
	window.obj4331_onTap_runningActionsCount = window.obj4331_onTap_runningActionsCount - 1;

if (window.obj4331_onTap_runningActionsCount < 0) {
	window.obj4331_onTap_runningActionsCount = 0;
} else if (window.obj4331_onTap_runningActionsCount == 0) {
	obj4331_onTap_actionGroup1();
}
}













































};
obj4331_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj4331_onTap_activeActionGroupIndex = -1;
		$("#obj4331").trigger("obj4331_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4331) {
				console.warn("de-queueing event obj4331." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4331").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4331_onTap_activeActionGroupIndex = 1;
	














































};
obj4334_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4334_onTap_activeActionGroupIndex = -1;
		$("#obj4334").trigger("obj4334_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4334) {
				console.warn("de-queueing event obj4334." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4334").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4334_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_4336();
function goToPage_4336() {
	window.obj4334_onTap_runningActionsCount = obj4334_onTap_runningActionsCount + 1;

	$("#anchor168")[0].click();
	window.obj4334_onTap_runningActionsCount = window.obj4334_onTap_runningActionsCount - 1;

if (window.obj4334_onTap_runningActionsCount < 0) {
	window.obj4334_onTap_runningActionsCount = 0;
} else if (window.obj4334_onTap_runningActionsCount == 0) {
	obj4334_onTap_actionGroup1();
}
}













































};
obj4334_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj4334_onTap_activeActionGroupIndex = -1;
		$("#obj4334").trigger("obj4334_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4334) {
				console.warn("de-queueing event obj4334." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4334").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4334_onTap_activeActionGroupIndex = 1;
	














































};
obj4340_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4340_onTap_activeActionGroupIndex = -1;
		$("#obj4340").trigger("obj4340_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4340) {
				console.warn("de-queueing event obj4340." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4340").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4340_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj5168
(function(){
	window.obj4340_onTap_runningActionsCount = obj4340_onTap_runningActionsCount + 1;


	var selector = "#obj5168";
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
					window.obj4340_onTap_runningActionsCount = window.obj4340_onTap_runningActionsCount - 1;

if (window.obj4340_onTap_runningActionsCount < 0) {
	window.obj4340_onTap_runningActionsCount = 0;
} else if (window.obj4340_onTap_runningActionsCount == 0) {
	obj4340_onTap_actionGroup1();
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
				window.obj4340_onTap_runningActionsCount = window.obj4340_onTap_runningActionsCount - 1;

if (window.obj4340_onTap_runningActionsCount < 0) {
	window.obj4340_onTap_runningActionsCount = 0;
} else if (window.obj4340_onTap_runningActionsCount == 0) {
	obj4340_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj4340_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4340_onTap_activeActionGroupIndex = -1;
		$("#obj4340").trigger("obj4340_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4340) {
				console.warn("de-queueing event obj4340." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4340").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4340_onTap_activeActionGroupIndex = 1;
	







//	action: playMovie
//	target: obj5168 
playMovie_4343();
function playMovie_4343() {
	window.obj4340_onTap_runningActionsCount = obj4340_onTap_runningActionsCount + 1;

	var myVideo = $("#obj5168")[0];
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
		    window.obj4340_onTap_runningActionsCount = window.obj4340_onTap_runningActionsCount - 1;

if (window.obj4340_onTap_runningActionsCount < 0) {
	window.obj4340_onTap_runningActionsCount = 0;
} else if (window.obj4340_onTap_runningActionsCount == 0) {
	obj4340_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj4340_onTap_runningActionsCount = window.obj4340_onTap_runningActionsCount - 1;

if (window.obj4340_onTap_runningActionsCount < 0) {
	window.obj4340_onTap_runningActionsCount = 0;
} else if (window.obj4340_onTap_runningActionsCount == 0) {
	obj4340_onTap_actionGroup2();
}
	}
}






































};
obj4340_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4340_onTap_activeActionGroupIndex = -1;
		$("#obj4340").trigger("obj4340_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4340) {
				console.warn("de-queueing event obj4340." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4340").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4340_onTap_activeActionGroupIndex = 2;
	


//	action: show 
//	selector: #obj4346
(function(){
	window.obj4340_onTap_runningActionsCount = obj4340_onTap_runningActionsCount + 1;


	var selector = "#obj4346";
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
					window.obj4340_onTap_runningActionsCount = window.obj4340_onTap_runningActionsCount - 1;

if (window.obj4340_onTap_runningActionsCount < 0) {
	window.obj4340_onTap_runningActionsCount = 0;
} else if (window.obj4340_onTap_runningActionsCount == 0) {
	obj4340_onTap_actionGroup3();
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
				window.obj4340_onTap_runningActionsCount = window.obj4340_onTap_runningActionsCount - 1;

if (window.obj4340_onTap_runningActionsCount < 0) {
	window.obj4340_onTap_runningActionsCount = 0;
} else if (window.obj4340_onTap_runningActionsCount == 0) {
	obj4340_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj4340_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4340_onTap_activeActionGroupIndex = -1;
		$("#obj4340").trigger("obj4340_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4340) {
				console.warn("de-queueing event obj4340." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4340").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4340_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj4340 
hide_4345();
function hide_4345() {
	var selector = "#obj4340";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj4340_onTap_runningActionsCount = obj4340_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj4340_onTap_runningActionsCount = window.obj4340_onTap_runningActionsCount - 1;

if (window.obj4340_onTap_runningActionsCount < 0) {
	window.obj4340_onTap_runningActionsCount = 0;
} else if (window.obj4340_onTap_runningActionsCount == 0) {
	obj4340_onTap_actionGroup4();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_4345(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj4340_onTap_runningActionsCount = window.obj4340_onTap_runningActionsCount - 1;

if (window.obj4340_onTap_runningActionsCount < 0) {
	window.obj4340_onTap_runningActionsCount = 0;
} else if (window.obj4340_onTap_runningActionsCount == 0) {
	obj4340_onTap_actionGroup4();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj4340_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj4340_onTap_activeActionGroupIndex = -1;
		$("#obj4340").trigger("obj4340_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4340) {
				console.warn("de-queueing event obj4340." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4340").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4340_onTap_activeActionGroupIndex = 4;
	














































};
obj4346_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4346_onTap_activeActionGroupIndex = -1;
		$("#obj4346").trigger("obj4346_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4346) {
				console.warn("de-queueing event obj4346." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4346").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4346_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj4340
(function(){
	window.obj4346_onTap_runningActionsCount = obj4346_onTap_runningActionsCount + 1;


	var selector = "#obj4340";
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
					window.obj4346_onTap_runningActionsCount = window.obj4346_onTap_runningActionsCount - 1;

if (window.obj4346_onTap_runningActionsCount < 0) {
	window.obj4346_onTap_runningActionsCount = 0;
} else if (window.obj4346_onTap_runningActionsCount == 0) {
	obj4346_onTap_actionGroup1();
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
				window.obj4346_onTap_runningActionsCount = window.obj4346_onTap_runningActionsCount - 1;

if (window.obj4346_onTap_runningActionsCount < 0) {
	window.obj4346_onTap_runningActionsCount = 0;
} else if (window.obj4346_onTap_runningActionsCount == 0) {
	obj4346_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj4346_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4346_onTap_activeActionGroupIndex = -1;
		$("#obj4346").trigger("obj4346_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4346) {
				console.warn("de-queueing event obj4346." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4346").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4346_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj4346 
hide_4349();
function hide_4349() {
	var selector = "#obj4346";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj4346_onTap_runningActionsCount = obj4346_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj4346_onTap_runningActionsCount = window.obj4346_onTap_runningActionsCount - 1;

if (window.obj4346_onTap_runningActionsCount < 0) {
	window.obj4346_onTap_runningActionsCount = 0;
} else if (window.obj4346_onTap_runningActionsCount == 0) {
	obj4346_onTap_actionGroup2();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_4349(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj4346_onTap_runningActionsCount = window.obj4346_onTap_runningActionsCount - 1;

if (window.obj4346_onTap_runningActionsCount < 0) {
	window.obj4346_onTap_runningActionsCount = 0;
} else if (window.obj4346_onTap_runningActionsCount == 0) {
	obj4346_onTap_actionGroup2();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj4346_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4346_onTap_activeActionGroupIndex = -1;
		$("#obj4346").trigger("obj4346_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4346) {
				console.warn("de-queueing event obj4346." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4346").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4346_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj5168 
hide_4350();
function hide_4350() {
	var selector = "#obj5168";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj4346_onTap_runningActionsCount = obj4346_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj4346_onTap_runningActionsCount = window.obj4346_onTap_runningActionsCount - 1;

if (window.obj4346_onTap_runningActionsCount < 0) {
	window.obj4346_onTap_runningActionsCount = 0;
} else if (window.obj4346_onTap_runningActionsCount == 0) {
	obj4346_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_4350(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj4346_onTap_runningActionsCount = window.obj4346_onTap_runningActionsCount - 1;

if (window.obj4346_onTap_runningActionsCount < 0) {
	window.obj4346_onTap_runningActionsCount = 0;
} else if (window.obj4346_onTap_runningActionsCount == 0) {
	obj4346_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}







//	action: stopMovie 
//	target: obj5168 
stopMovie_4351();
function stopMovie_4351() {
	window.obj4346_onTap_runningActionsCount = obj4346_onTap_runningActionsCount + 1;

	var myVideo = $("#obj5168")[0];
	myVideo.pause();
	window.obj4346_onTap_runningActionsCount = window.obj4346_onTap_runningActionsCount - 1;

if (window.obj4346_onTap_runningActionsCount < 0) {
	window.obj4346_onTap_runningActionsCount = 0;
} else if (window.obj4346_onTap_runningActionsCount == 0) {
	obj4346_onTap_actionGroup3();
}
}




































};
obj4346_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj4346_onTap_activeActionGroupIndex = -1;
		$("#obj4346").trigger("obj4346_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4346) {
				console.warn("de-queueing event obj4346." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4346").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4346_onTap_activeActionGroupIndex = 3;
	














































};
obj4352_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4352_onTap_activeActionGroupIndex = -1;
		$("#obj4352").trigger("obj4352_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4352) {
				console.warn("de-queueing event obj4352." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4352").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4352_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_4355();
function goToPage_4355() {
	window.obj4352_onTap_runningActionsCount = obj4352_onTap_runningActionsCount + 1;

	$("#anchor169")[0].click();
	window.obj4352_onTap_runningActionsCount = window.obj4352_onTap_runningActionsCount - 1;

if (window.obj4352_onTap_runningActionsCount < 0) {
	window.obj4352_onTap_runningActionsCount = 0;
} else if (window.obj4352_onTap_runningActionsCount == 0) {
	obj4352_onTap_actionGroup1();
}
}













































};
obj4352_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj4352_onTap_activeActionGroupIndex = -1;
		$("#obj4352").trigger("obj4352_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4352) {
				console.warn("de-queueing event obj4352." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4352").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4352_onTap_activeActionGroupIndex = 1;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		






























































/*
 *
 *   obj4366: Event Touch Down
 *
 */

$("#obj4366").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj4366_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj4366_onTap is still running");
	return;
}
var obj4366_onTap_runningActionsCount = 0;
var obj4366_onTap_loopCount = 0;
obj4366_onTap_actionGroup0();
});

















































































































/*
 *
 *   obj4331: Event Touch Down
 *
 */

$("#obj4331").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj4331_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj4331_onTap is still running");
	return;
}
var obj4331_onTap_runningActionsCount = 0;
var obj4331_onTap_loopCount = 0;
obj4331_onTap_actionGroup0();
});


















/*
 *
 *   obj4334: Event Touch Down
 *
 */

$("#obj4334").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj4334_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj4334_onTap is still running");
	return;
}
var obj4334_onTap_runningActionsCount = 0;
var obj4334_onTap_loopCount = 0;
obj4334_onTap_actionGroup0();
});





































/*
 *
 *   obj4340: Event Touch Down
 *
 */

$("#obj4340").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj4340_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj4340_onTap is still running");
	return;
}
var obj4340_onTap_runningActionsCount = 0;
var obj4340_onTap_loopCount = 0;
obj4340_onTap_actionGroup0();
});


















/*
 *
 *   obj4346: Event Touch Down
 *
 */

$("#obj4346").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj4346_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj4346_onTap is still running");
	return;
}
var obj4346_onTap_runningActionsCount = 0;
var obj4346_onTap_loopCount = 0;
obj4346_onTap_actionGroup0();
});


















/*
 *
 *   obj4352: Event Touch Down
 *
 */

$("#obj4352").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj4352_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj4352_onTap is still running");
	return;
}
var obj4352_onTap_runningActionsCount = 0;
var obj4352_onTap_loopCount = 0;
obj4352_onTap_actionGroup0();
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
	
$("#obj4356").trigger('SCEventShow');
$("#obj4360").trigger('SCEventShow');
$("#obj4364").trigger('SCEventShow');
$("#obj4366").trigger('SCEventShow');
$("#obj6650").trigger('SCEventShow');
$("#obj4358").trigger('SCEventShow');
$("#obj4362").trigger('SCEventShow');
$("#obj4329").trigger('SCEventShow');
$("#obj4331").trigger('SCEventShow');
$("#obj4334").trigger('SCEventShow');
$("#obj4337").trigger('SCEventShow');
$("#obj4340").trigger('SCEventShow');
$("#obj4352").trigger('SCEventShow');
	

});