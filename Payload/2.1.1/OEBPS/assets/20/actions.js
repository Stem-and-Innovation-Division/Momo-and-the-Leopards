pubcoder.projectID = pubcoder.projectID || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.id = pubcoder.project.id || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.title = pubcoder.project.title || "Momo and the Leopards";
pubcoder.page.id = pubcoder.page.id || 4054;
pubcoder.page.title = pubcoder.page.title || "Glossary branches";
pubcoder.page.number = pubcoder.page.number || 20;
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
var obj4245_onTap_activeActionGroupIndex = -1;
var obj4245_onTap_runningActionsCount = 0;
var obj4245_onTap_loopCount = 0;
var obj4057_onTap_activeActionGroupIndex = -1;
var obj4057_onTap_runningActionsCount = 0;
var obj4057_onTap_loopCount = 0;
var obj4060_onTap_activeActionGroupIndex = -1;
var obj4060_onTap_runningActionsCount = 0;
var obj4060_onTap_loopCount = 0;
var obj4066_onTap_activeActionGroupIndex = -1;
var obj4066_onTap_runningActionsCount = 0;
var obj4066_onTap_loopCount = 0;
var obj4072_onTap_activeActionGroupIndex = -1;
var obj4072_onTap_runningActionsCount = 0;
var obj4072_onTap_loopCount = 0;
var obj4078_onTap_activeActionGroupIndex = -1;
var obj4078_onTap_runningActionsCount = 0;
var obj4078_onTap_loopCount = 0;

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
		
obj4245_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4245_onTap_activeActionGroupIndex = -1;
		$("#obj4245").trigger("obj4245_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4245) {
				console.warn("de-queueing event obj4245." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4245").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4245_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_4451();
function goToPage_4451() {
	window.obj4245_onTap_runningActionsCount = obj4245_onTap_runningActionsCount + 1;

	$("#anchor144")[0].click();
	window.obj4245_onTap_runningActionsCount = window.obj4245_onTap_runningActionsCount - 1;

if (window.obj4245_onTap_runningActionsCount < 0) {
	window.obj4245_onTap_runningActionsCount = 0;
} else if (window.obj4245_onTap_runningActionsCount == 0) {
	obj4245_onTap_actionGroup1();
}
}













































};
obj4245_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj4245_onTap_activeActionGroupIndex = -1;
		$("#obj4245").trigger("obj4245_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4245) {
				console.warn("de-queueing event obj4245." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4245").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4245_onTap_activeActionGroupIndex = 1;
	














































};
obj4057_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4057_onTap_activeActionGroupIndex = -1;
		$("#obj4057").trigger("obj4057_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4057) {
				console.warn("de-queueing event obj4057." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4057").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4057_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_4059();
function goToPage_4059() {
	window.obj4057_onTap_runningActionsCount = obj4057_onTap_runningActionsCount + 1;

	$("#anchor146")[0].click();
	window.obj4057_onTap_runningActionsCount = window.obj4057_onTap_runningActionsCount - 1;

if (window.obj4057_onTap_runningActionsCount < 0) {
	window.obj4057_onTap_runningActionsCount = 0;
} else if (window.obj4057_onTap_runningActionsCount == 0) {
	obj4057_onTap_actionGroup1();
}
}













































};
obj4057_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj4057_onTap_activeActionGroupIndex = -1;
		$("#obj4057").trigger("obj4057_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4057) {
				console.warn("de-queueing event obj4057." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4057").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4057_onTap_activeActionGroupIndex = 1;
	














































};
obj4060_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4060_onTap_activeActionGroupIndex = -1;
		$("#obj4060").trigger("obj4060_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4060) {
				console.warn("de-queueing event obj4060." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4060").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4060_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_4062();
function goToPage_4062() {
	window.obj4060_onTap_runningActionsCount = obj4060_onTap_runningActionsCount + 1;

	$("#anchor147")[0].click();
	window.obj4060_onTap_runningActionsCount = window.obj4060_onTap_runningActionsCount - 1;

if (window.obj4060_onTap_runningActionsCount < 0) {
	window.obj4060_onTap_runningActionsCount = 0;
} else if (window.obj4060_onTap_runningActionsCount == 0) {
	obj4060_onTap_actionGroup1();
}
}













































};
obj4060_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj4060_onTap_activeActionGroupIndex = -1;
		$("#obj4060").trigger("obj4060_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4060) {
				console.warn("de-queueing event obj4060." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4060").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4060_onTap_activeActionGroupIndex = 1;
	














































};
obj4066_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4066_onTap_activeActionGroupIndex = -1;
		$("#obj4066").trigger("obj4066_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4066) {
				console.warn("de-queueing event obj4066." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4066").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4066_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj5159
(function(){
	window.obj4066_onTap_runningActionsCount = obj4066_onTap_runningActionsCount + 1;


	var selector = "#obj5159";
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
					window.obj4066_onTap_runningActionsCount = window.obj4066_onTap_runningActionsCount - 1;

if (window.obj4066_onTap_runningActionsCount < 0) {
	window.obj4066_onTap_runningActionsCount = 0;
} else if (window.obj4066_onTap_runningActionsCount == 0) {
	obj4066_onTap_actionGroup1();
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
				window.obj4066_onTap_runningActionsCount = window.obj4066_onTap_runningActionsCount - 1;

if (window.obj4066_onTap_runningActionsCount < 0) {
	window.obj4066_onTap_runningActionsCount = 0;
} else if (window.obj4066_onTap_runningActionsCount == 0) {
	obj4066_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj4066_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4066_onTap_activeActionGroupIndex = -1;
		$("#obj4066").trigger("obj4066_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4066) {
				console.warn("de-queueing event obj4066." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4066").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4066_onTap_activeActionGroupIndex = 1;
	







//	action: playMovie
//	target: obj5159 
playMovie_4069();
function playMovie_4069() {
	window.obj4066_onTap_runningActionsCount = obj4066_onTap_runningActionsCount + 1;

	var myVideo = $("#obj5159")[0];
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
		    window.obj4066_onTap_runningActionsCount = window.obj4066_onTap_runningActionsCount - 1;

if (window.obj4066_onTap_runningActionsCount < 0) {
	window.obj4066_onTap_runningActionsCount = 0;
} else if (window.obj4066_onTap_runningActionsCount == 0) {
	obj4066_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj4066_onTap_runningActionsCount = window.obj4066_onTap_runningActionsCount - 1;

if (window.obj4066_onTap_runningActionsCount < 0) {
	window.obj4066_onTap_runningActionsCount = 0;
} else if (window.obj4066_onTap_runningActionsCount == 0) {
	obj4066_onTap_actionGroup2();
}
	}
}






































};
obj4066_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4066_onTap_activeActionGroupIndex = -1;
		$("#obj4066").trigger("obj4066_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4066) {
				console.warn("de-queueing event obj4066." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4066").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4066_onTap_activeActionGroupIndex = 2;
	


//	action: show 
//	selector: #obj4072
(function(){
	window.obj4066_onTap_runningActionsCount = obj4066_onTap_runningActionsCount + 1;


	var selector = "#obj4072";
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
					window.obj4066_onTap_runningActionsCount = window.obj4066_onTap_runningActionsCount - 1;

if (window.obj4066_onTap_runningActionsCount < 0) {
	window.obj4066_onTap_runningActionsCount = 0;
} else if (window.obj4066_onTap_runningActionsCount == 0) {
	obj4066_onTap_actionGroup3();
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
				window.obj4066_onTap_runningActionsCount = window.obj4066_onTap_runningActionsCount - 1;

if (window.obj4066_onTap_runningActionsCount < 0) {
	window.obj4066_onTap_runningActionsCount = 0;
} else if (window.obj4066_onTap_runningActionsCount == 0) {
	obj4066_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj4066_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4066_onTap_activeActionGroupIndex = -1;
		$("#obj4066").trigger("obj4066_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4066) {
				console.warn("de-queueing event obj4066." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4066").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4066_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj4066 
hide_4071();
function hide_4071() {
	var selector = "#obj4066";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj4066_onTap_runningActionsCount = obj4066_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj4066_onTap_runningActionsCount = window.obj4066_onTap_runningActionsCount - 1;

if (window.obj4066_onTap_runningActionsCount < 0) {
	window.obj4066_onTap_runningActionsCount = 0;
} else if (window.obj4066_onTap_runningActionsCount == 0) {
	obj4066_onTap_actionGroup4();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_4071(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj4066_onTap_runningActionsCount = window.obj4066_onTap_runningActionsCount - 1;

if (window.obj4066_onTap_runningActionsCount < 0) {
	window.obj4066_onTap_runningActionsCount = 0;
} else if (window.obj4066_onTap_runningActionsCount == 0) {
	obj4066_onTap_actionGroup4();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj4066_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj4066_onTap_activeActionGroupIndex = -1;
		$("#obj4066").trigger("obj4066_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4066) {
				console.warn("de-queueing event obj4066." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4066").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4066_onTap_activeActionGroupIndex = 4;
	














































};
obj4072_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4072_onTap_activeActionGroupIndex = -1;
		$("#obj4072").trigger("obj4072_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4072) {
				console.warn("de-queueing event obj4072." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4072").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4072_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj4066
(function(){
	window.obj4072_onTap_runningActionsCount = obj4072_onTap_runningActionsCount + 1;


	var selector = "#obj4066";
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
					window.obj4072_onTap_runningActionsCount = window.obj4072_onTap_runningActionsCount - 1;

if (window.obj4072_onTap_runningActionsCount < 0) {
	window.obj4072_onTap_runningActionsCount = 0;
} else if (window.obj4072_onTap_runningActionsCount == 0) {
	obj4072_onTap_actionGroup1();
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
				window.obj4072_onTap_runningActionsCount = window.obj4072_onTap_runningActionsCount - 1;

if (window.obj4072_onTap_runningActionsCount < 0) {
	window.obj4072_onTap_runningActionsCount = 0;
} else if (window.obj4072_onTap_runningActionsCount == 0) {
	obj4072_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj4072_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4072_onTap_activeActionGroupIndex = -1;
		$("#obj4072").trigger("obj4072_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4072) {
				console.warn("de-queueing event obj4072." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4072").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4072_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj4072 
hide_4075();
function hide_4075() {
	var selector = "#obj4072";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj4072_onTap_runningActionsCount = obj4072_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj4072_onTap_runningActionsCount = window.obj4072_onTap_runningActionsCount - 1;

if (window.obj4072_onTap_runningActionsCount < 0) {
	window.obj4072_onTap_runningActionsCount = 0;
} else if (window.obj4072_onTap_runningActionsCount == 0) {
	obj4072_onTap_actionGroup2();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_4075(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj4072_onTap_runningActionsCount = window.obj4072_onTap_runningActionsCount - 1;

if (window.obj4072_onTap_runningActionsCount < 0) {
	window.obj4072_onTap_runningActionsCount = 0;
} else if (window.obj4072_onTap_runningActionsCount == 0) {
	obj4072_onTap_actionGroup2();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj4072_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4072_onTap_activeActionGroupIndex = -1;
		$("#obj4072").trigger("obj4072_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4072) {
				console.warn("de-queueing event obj4072." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4072").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4072_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj5159 
hide_4076();
function hide_4076() {
	var selector = "#obj5159";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj4072_onTap_runningActionsCount = obj4072_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj4072_onTap_runningActionsCount = window.obj4072_onTap_runningActionsCount - 1;

if (window.obj4072_onTap_runningActionsCount < 0) {
	window.obj4072_onTap_runningActionsCount = 0;
} else if (window.obj4072_onTap_runningActionsCount == 0) {
	obj4072_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_4076(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj4072_onTap_runningActionsCount = window.obj4072_onTap_runningActionsCount - 1;

if (window.obj4072_onTap_runningActionsCount < 0) {
	window.obj4072_onTap_runningActionsCount = 0;
} else if (window.obj4072_onTap_runningActionsCount == 0) {
	obj4072_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}







//	action: stopMovie 
//	target: obj5159 
stopMovie_4077();
function stopMovie_4077() {
	window.obj4072_onTap_runningActionsCount = obj4072_onTap_runningActionsCount + 1;

	var myVideo = $("#obj5159")[0];
	myVideo.pause();
	window.obj4072_onTap_runningActionsCount = window.obj4072_onTap_runningActionsCount - 1;

if (window.obj4072_onTap_runningActionsCount < 0) {
	window.obj4072_onTap_runningActionsCount = 0;
} else if (window.obj4072_onTap_runningActionsCount == 0) {
	obj4072_onTap_actionGroup3();
}
}




































};
obj4072_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj4072_onTap_activeActionGroupIndex = -1;
		$("#obj4072").trigger("obj4072_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4072) {
				console.warn("de-queueing event obj4072." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4072").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4072_onTap_activeActionGroupIndex = 3;
	














































};
obj4078_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4078_onTap_activeActionGroupIndex = -1;
		$("#obj4078").trigger("obj4078_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4078) {
				console.warn("de-queueing event obj4078." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4078").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4078_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_4081();
function goToPage_4081() {
	window.obj4078_onTap_runningActionsCount = obj4078_onTap_runningActionsCount + 1;

	$("#anchor148")[0].click();
	window.obj4078_onTap_runningActionsCount = window.obj4078_onTap_runningActionsCount - 1;

if (window.obj4078_onTap_runningActionsCount < 0) {
	window.obj4078_onTap_runningActionsCount = 0;
} else if (window.obj4078_onTap_runningActionsCount == 0) {
	obj4078_onTap_actionGroup1();
}
}













































};
obj4078_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj4078_onTap_activeActionGroupIndex = -1;
		$("#obj4078").trigger("obj4078_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4078) {
				console.warn("de-queueing event obj4078." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4078").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4078_onTap_activeActionGroupIndex = 1;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		






























































/*
 *
 *   obj4245: Event Touch Down
 *
 */

$("#obj4245").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj4245_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj4245_onTap is still running");
	return;
}
var obj4245_onTap_runningActionsCount = 0;
var obj4245_onTap_loopCount = 0;
obj4245_onTap_actionGroup0();
});

















































































































/*
 *
 *   obj4057: Event Touch Down
 *
 */

$("#obj4057").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj4057_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj4057_onTap is still running");
	return;
}
var obj4057_onTap_runningActionsCount = 0;
var obj4057_onTap_loopCount = 0;
obj4057_onTap_actionGroup0();
});


















/*
 *
 *   obj4060: Event Touch Down
 *
 */

$("#obj4060").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj4060_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj4060_onTap is still running");
	return;
}
var obj4060_onTap_runningActionsCount = 0;
var obj4060_onTap_loopCount = 0;
obj4060_onTap_actionGroup0();
});





































/*
 *
 *   obj4066: Event Touch Down
 *
 */

$("#obj4066").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj4066_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj4066_onTap is still running");
	return;
}
var obj4066_onTap_runningActionsCount = 0;
var obj4066_onTap_loopCount = 0;
obj4066_onTap_actionGroup0();
});


















/*
 *
 *   obj4072: Event Touch Down
 *
 */

$("#obj4072").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj4072_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj4072_onTap is still running");
	return;
}
var obj4072_onTap_runningActionsCount = 0;
var obj4072_onTap_loopCount = 0;
obj4072_onTap_actionGroup0();
});


















/*
 *
 *   obj4078: Event Touch Down
 *
 */

$("#obj4078").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj4078_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj4078_onTap is still running");
	return;
}
var obj4078_onTap_runningActionsCount = 0;
var obj4078_onTap_loopCount = 0;
obj4078_onTap_actionGroup0();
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
	
$("#obj4082").trigger('SCEventShow');
$("#obj4086").trigger('SCEventShow');
$("#obj4090").trigger('SCEventShow');
$("#obj4245").trigger('SCEventShow');
$("#obj6641").trigger('SCEventShow');
$("#obj4084").trigger('SCEventShow');
$("#obj4088").trigger('SCEventShow');
$("#obj4055").trigger('SCEventShow');
$("#obj4057").trigger('SCEventShow');
$("#obj4060").trigger('SCEventShow');
$("#obj4063").trigger('SCEventShow');
$("#obj4066").trigger('SCEventShow');
$("#obj4078").trigger('SCEventShow');
	

});