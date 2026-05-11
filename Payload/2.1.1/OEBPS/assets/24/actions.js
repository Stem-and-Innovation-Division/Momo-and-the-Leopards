pubcoder.projectID = pubcoder.projectID || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.id = pubcoder.project.id || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.title = pubcoder.project.title || "Momo and the Leopards";
pubcoder.page.id = pubcoder.page.id || 4368;
pubcoder.page.title = pubcoder.page.title || "Glossary shouted";
pubcoder.page.number = pubcoder.page.number || 24;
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
var obj4406_onTap_activeActionGroupIndex = -1;
var obj4406_onTap_runningActionsCount = 0;
var obj4406_onTap_loopCount = 0;
var obj4371_onTap_activeActionGroupIndex = -1;
var obj4371_onTap_runningActionsCount = 0;
var obj4371_onTap_loopCount = 0;
var obj4374_onTap_activeActionGroupIndex = -1;
var obj4374_onTap_runningActionsCount = 0;
var obj4374_onTap_loopCount = 0;
var obj4380_onTap_activeActionGroupIndex = -1;
var obj4380_onTap_runningActionsCount = 0;
var obj4380_onTap_loopCount = 0;
var obj4386_onTap_activeActionGroupIndex = -1;
var obj4386_onTap_runningActionsCount = 0;
var obj4386_onTap_loopCount = 0;
var obj4392_onTap_activeActionGroupIndex = -1;
var obj4392_onTap_runningActionsCount = 0;
var obj4392_onTap_loopCount = 0;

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
		
obj4406_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4406_onTap_activeActionGroupIndex = -1;
		$("#obj4406").trigger("obj4406_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4406) {
				console.warn("de-queueing event obj4406." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4406").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4406_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_4455();
function goToPage_4455() {
	window.obj4406_onTap_runningActionsCount = obj4406_onTap_runningActionsCount + 1;

	$("#anchor172")[0].click();
	window.obj4406_onTap_runningActionsCount = window.obj4406_onTap_runningActionsCount - 1;

if (window.obj4406_onTap_runningActionsCount < 0) {
	window.obj4406_onTap_runningActionsCount = 0;
} else if (window.obj4406_onTap_runningActionsCount == 0) {
	obj4406_onTap_actionGroup1();
}
}













































};
obj4406_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj4406_onTap_activeActionGroupIndex = -1;
		$("#obj4406").trigger("obj4406_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4406) {
				console.warn("de-queueing event obj4406." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4406").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4406_onTap_activeActionGroupIndex = 1;
	














































};
obj4371_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4371_onTap_activeActionGroupIndex = -1;
		$("#obj4371").trigger("obj4371_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4371) {
				console.warn("de-queueing event obj4371." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4371").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4371_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_4373();
function goToPage_4373() {
	window.obj4371_onTap_runningActionsCount = obj4371_onTap_runningActionsCount + 1;

	$("#anchor174")[0].click();
	window.obj4371_onTap_runningActionsCount = window.obj4371_onTap_runningActionsCount - 1;

if (window.obj4371_onTap_runningActionsCount < 0) {
	window.obj4371_onTap_runningActionsCount = 0;
} else if (window.obj4371_onTap_runningActionsCount == 0) {
	obj4371_onTap_actionGroup1();
}
}













































};
obj4371_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj4371_onTap_activeActionGroupIndex = -1;
		$("#obj4371").trigger("obj4371_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4371) {
				console.warn("de-queueing event obj4371." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4371").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4371_onTap_activeActionGroupIndex = 1;
	














































};
obj4374_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4374_onTap_activeActionGroupIndex = -1;
		$("#obj4374").trigger("obj4374_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4374) {
				console.warn("de-queueing event obj4374." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4374").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4374_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_4376();
function goToPage_4376() {
	window.obj4374_onTap_runningActionsCount = obj4374_onTap_runningActionsCount + 1;

	$("#anchor175")[0].click();
	window.obj4374_onTap_runningActionsCount = window.obj4374_onTap_runningActionsCount - 1;

if (window.obj4374_onTap_runningActionsCount < 0) {
	window.obj4374_onTap_runningActionsCount = 0;
} else if (window.obj4374_onTap_runningActionsCount == 0) {
	obj4374_onTap_actionGroup1();
}
}













































};
obj4374_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj4374_onTap_activeActionGroupIndex = -1;
		$("#obj4374").trigger("obj4374_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4374) {
				console.warn("de-queueing event obj4374." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4374").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4374_onTap_activeActionGroupIndex = 1;
	














































};
obj4380_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4380_onTap_activeActionGroupIndex = -1;
		$("#obj4380").trigger("obj4380_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4380) {
				console.warn("de-queueing event obj4380." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4380").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4380_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj5171
(function(){
	window.obj4380_onTap_runningActionsCount = obj4380_onTap_runningActionsCount + 1;


	var selector = "#obj5171";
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
					window.obj4380_onTap_runningActionsCount = window.obj4380_onTap_runningActionsCount - 1;

if (window.obj4380_onTap_runningActionsCount < 0) {
	window.obj4380_onTap_runningActionsCount = 0;
} else if (window.obj4380_onTap_runningActionsCount == 0) {
	obj4380_onTap_actionGroup1();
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
				window.obj4380_onTap_runningActionsCount = window.obj4380_onTap_runningActionsCount - 1;

if (window.obj4380_onTap_runningActionsCount < 0) {
	window.obj4380_onTap_runningActionsCount = 0;
} else if (window.obj4380_onTap_runningActionsCount == 0) {
	obj4380_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj4380_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4380_onTap_activeActionGroupIndex = -1;
		$("#obj4380").trigger("obj4380_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4380) {
				console.warn("de-queueing event obj4380." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4380").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4380_onTap_activeActionGroupIndex = 1;
	







//	action: playMovie
//	target: obj5171 
playMovie_4383();
function playMovie_4383() {
	window.obj4380_onTap_runningActionsCount = obj4380_onTap_runningActionsCount + 1;

	var myVideo = $("#obj5171")[0];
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
		    window.obj4380_onTap_runningActionsCount = window.obj4380_onTap_runningActionsCount - 1;

if (window.obj4380_onTap_runningActionsCount < 0) {
	window.obj4380_onTap_runningActionsCount = 0;
} else if (window.obj4380_onTap_runningActionsCount == 0) {
	obj4380_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj4380_onTap_runningActionsCount = window.obj4380_onTap_runningActionsCount - 1;

if (window.obj4380_onTap_runningActionsCount < 0) {
	window.obj4380_onTap_runningActionsCount = 0;
} else if (window.obj4380_onTap_runningActionsCount == 0) {
	obj4380_onTap_actionGroup2();
}
	}
}






































};
obj4380_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4380_onTap_activeActionGroupIndex = -1;
		$("#obj4380").trigger("obj4380_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4380) {
				console.warn("de-queueing event obj4380." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4380").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4380_onTap_activeActionGroupIndex = 2;
	


//	action: show 
//	selector: #obj4386
(function(){
	window.obj4380_onTap_runningActionsCount = obj4380_onTap_runningActionsCount + 1;


	var selector = "#obj4386";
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
					window.obj4380_onTap_runningActionsCount = window.obj4380_onTap_runningActionsCount - 1;

if (window.obj4380_onTap_runningActionsCount < 0) {
	window.obj4380_onTap_runningActionsCount = 0;
} else if (window.obj4380_onTap_runningActionsCount == 0) {
	obj4380_onTap_actionGroup3();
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
				window.obj4380_onTap_runningActionsCount = window.obj4380_onTap_runningActionsCount - 1;

if (window.obj4380_onTap_runningActionsCount < 0) {
	window.obj4380_onTap_runningActionsCount = 0;
} else if (window.obj4380_onTap_runningActionsCount == 0) {
	obj4380_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj4380_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4380_onTap_activeActionGroupIndex = -1;
		$("#obj4380").trigger("obj4380_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4380) {
				console.warn("de-queueing event obj4380." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4380").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4380_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj4380 
hide_4385();
function hide_4385() {
	var selector = "#obj4380";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj4380_onTap_runningActionsCount = obj4380_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj4380_onTap_runningActionsCount = window.obj4380_onTap_runningActionsCount - 1;

if (window.obj4380_onTap_runningActionsCount < 0) {
	window.obj4380_onTap_runningActionsCount = 0;
} else if (window.obj4380_onTap_runningActionsCount == 0) {
	obj4380_onTap_actionGroup4();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_4385(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj4380_onTap_runningActionsCount = window.obj4380_onTap_runningActionsCount - 1;

if (window.obj4380_onTap_runningActionsCount < 0) {
	window.obj4380_onTap_runningActionsCount = 0;
} else if (window.obj4380_onTap_runningActionsCount == 0) {
	obj4380_onTap_actionGroup4();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj4380_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj4380_onTap_activeActionGroupIndex = -1;
		$("#obj4380").trigger("obj4380_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4380) {
				console.warn("de-queueing event obj4380." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4380").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4380_onTap_activeActionGroupIndex = 4;
	














































};
obj4386_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4386_onTap_activeActionGroupIndex = -1;
		$("#obj4386").trigger("obj4386_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4386) {
				console.warn("de-queueing event obj4386." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4386").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4386_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj4380
(function(){
	window.obj4386_onTap_runningActionsCount = obj4386_onTap_runningActionsCount + 1;


	var selector = "#obj4380";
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
					window.obj4386_onTap_runningActionsCount = window.obj4386_onTap_runningActionsCount - 1;

if (window.obj4386_onTap_runningActionsCount < 0) {
	window.obj4386_onTap_runningActionsCount = 0;
} else if (window.obj4386_onTap_runningActionsCount == 0) {
	obj4386_onTap_actionGroup1();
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
				window.obj4386_onTap_runningActionsCount = window.obj4386_onTap_runningActionsCount - 1;

if (window.obj4386_onTap_runningActionsCount < 0) {
	window.obj4386_onTap_runningActionsCount = 0;
} else if (window.obj4386_onTap_runningActionsCount == 0) {
	obj4386_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj4386_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4386_onTap_activeActionGroupIndex = -1;
		$("#obj4386").trigger("obj4386_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4386) {
				console.warn("de-queueing event obj4386." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4386").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4386_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj4386 
hide_4389();
function hide_4389() {
	var selector = "#obj4386";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj4386_onTap_runningActionsCount = obj4386_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj4386_onTap_runningActionsCount = window.obj4386_onTap_runningActionsCount - 1;

if (window.obj4386_onTap_runningActionsCount < 0) {
	window.obj4386_onTap_runningActionsCount = 0;
} else if (window.obj4386_onTap_runningActionsCount == 0) {
	obj4386_onTap_actionGroup2();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_4389(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj4386_onTap_runningActionsCount = window.obj4386_onTap_runningActionsCount - 1;

if (window.obj4386_onTap_runningActionsCount < 0) {
	window.obj4386_onTap_runningActionsCount = 0;
} else if (window.obj4386_onTap_runningActionsCount == 0) {
	obj4386_onTap_actionGroup2();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj4386_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4386_onTap_activeActionGroupIndex = -1;
		$("#obj4386").trigger("obj4386_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4386) {
				console.warn("de-queueing event obj4386." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4386").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4386_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj5171 
hide_4390();
function hide_4390() {
	var selector = "#obj5171";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj4386_onTap_runningActionsCount = obj4386_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj4386_onTap_runningActionsCount = window.obj4386_onTap_runningActionsCount - 1;

if (window.obj4386_onTap_runningActionsCount < 0) {
	window.obj4386_onTap_runningActionsCount = 0;
} else if (window.obj4386_onTap_runningActionsCount == 0) {
	obj4386_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_4390(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj4386_onTap_runningActionsCount = window.obj4386_onTap_runningActionsCount - 1;

if (window.obj4386_onTap_runningActionsCount < 0) {
	window.obj4386_onTap_runningActionsCount = 0;
} else if (window.obj4386_onTap_runningActionsCount == 0) {
	obj4386_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}







//	action: stopMovie 
//	target: obj5171 
stopMovie_4391();
function stopMovie_4391() {
	window.obj4386_onTap_runningActionsCount = obj4386_onTap_runningActionsCount + 1;

	var myVideo = $("#obj5171")[0];
	myVideo.pause();
	window.obj4386_onTap_runningActionsCount = window.obj4386_onTap_runningActionsCount - 1;

if (window.obj4386_onTap_runningActionsCount < 0) {
	window.obj4386_onTap_runningActionsCount = 0;
} else if (window.obj4386_onTap_runningActionsCount == 0) {
	obj4386_onTap_actionGroup3();
}
}




































};
obj4386_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj4386_onTap_activeActionGroupIndex = -1;
		$("#obj4386").trigger("obj4386_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4386) {
				console.warn("de-queueing event obj4386." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4386").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4386_onTap_activeActionGroupIndex = 3;
	














































};
obj4392_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4392_onTap_activeActionGroupIndex = -1;
		$("#obj4392").trigger("obj4392_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4392) {
				console.warn("de-queueing event obj4392." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4392").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4392_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_4395();
function goToPage_4395() {
	window.obj4392_onTap_runningActionsCount = obj4392_onTap_runningActionsCount + 1;

	$("#anchor176")[0].click();
	window.obj4392_onTap_runningActionsCount = window.obj4392_onTap_runningActionsCount - 1;

if (window.obj4392_onTap_runningActionsCount < 0) {
	window.obj4392_onTap_runningActionsCount = 0;
} else if (window.obj4392_onTap_runningActionsCount == 0) {
	obj4392_onTap_actionGroup1();
}
}













































};
obj4392_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj4392_onTap_activeActionGroupIndex = -1;
		$("#obj4392").trigger("obj4392_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4392) {
				console.warn("de-queueing event obj4392." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4392").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4392_onTap_activeActionGroupIndex = 1;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		






























































/*
 *
 *   obj4406: Event Touch Down
 *
 */

$("#obj4406").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj4406_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj4406_onTap is still running");
	return;
}
var obj4406_onTap_runningActionsCount = 0;
var obj4406_onTap_loopCount = 0;
obj4406_onTap_actionGroup0();
});

















































































































/*
 *
 *   obj4371: Event Touch Down
 *
 */

$("#obj4371").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj4371_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj4371_onTap is still running");
	return;
}
var obj4371_onTap_runningActionsCount = 0;
var obj4371_onTap_loopCount = 0;
obj4371_onTap_actionGroup0();
});


















/*
 *
 *   obj4374: Event Touch Down
 *
 */

$("#obj4374").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj4374_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj4374_onTap is still running");
	return;
}
var obj4374_onTap_runningActionsCount = 0;
var obj4374_onTap_loopCount = 0;
obj4374_onTap_actionGroup0();
});





































/*
 *
 *   obj4380: Event Touch Down
 *
 */

$("#obj4380").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj4380_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj4380_onTap is still running");
	return;
}
var obj4380_onTap_runningActionsCount = 0;
var obj4380_onTap_loopCount = 0;
obj4380_onTap_actionGroup0();
});


















/*
 *
 *   obj4386: Event Touch Down
 *
 */

$("#obj4386").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj4386_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj4386_onTap is still running");
	return;
}
var obj4386_onTap_runningActionsCount = 0;
var obj4386_onTap_loopCount = 0;
obj4386_onTap_actionGroup0();
});


















/*
 *
 *   obj4392: Event Touch Down
 *
 */

$("#obj4392").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj4392_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj4392_onTap is still running");
	return;
}
var obj4392_onTap_runningActionsCount = 0;
var obj4392_onTap_loopCount = 0;
obj4392_onTap_actionGroup0();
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
	
$("#obj4396").trigger('SCEventShow');
$("#obj4400").trigger('SCEventShow');
$("#obj4404").trigger('SCEventShow');
$("#obj4406").trigger('SCEventShow');
$("#obj6653").trigger('SCEventShow');
$("#obj4398").trigger('SCEventShow');
$("#obj4402").trigger('SCEventShow');
$("#obj4369").trigger('SCEventShow');
$("#obj4371").trigger('SCEventShow');
$("#obj4374").trigger('SCEventShow');
$("#obj4377").trigger('SCEventShow');
$("#obj4380").trigger('SCEventShow');
$("#obj4392").trigger('SCEventShow');
	

});