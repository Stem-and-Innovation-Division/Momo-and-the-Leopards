pubcoder.projectID = pubcoder.projectID || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.id = pubcoder.project.id || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.title = pubcoder.project.title || "Momo and the Leopards";
pubcoder.page.id = pubcoder.page.id || 4408;
pubcoder.page.title = pubcoder.page.title || "Glossary threw";
pubcoder.page.number = pubcoder.page.number || 25;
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
var obj4446_onTap_activeActionGroupIndex = -1;
var obj4446_onTap_runningActionsCount = 0;
var obj4446_onTap_loopCount = 0;
var obj4411_onTap_activeActionGroupIndex = -1;
var obj4411_onTap_runningActionsCount = 0;
var obj4411_onTap_loopCount = 0;
var obj4414_onTap_activeActionGroupIndex = -1;
var obj4414_onTap_runningActionsCount = 0;
var obj4414_onTap_loopCount = 0;
var obj4420_onTap_activeActionGroupIndex = -1;
var obj4420_onTap_runningActionsCount = 0;
var obj4420_onTap_loopCount = 0;
var obj4426_onTap_activeActionGroupIndex = -1;
var obj4426_onTap_runningActionsCount = 0;
var obj4426_onTap_loopCount = 0;
var obj4432_onTap_activeActionGroupIndex = -1;
var obj4432_onTap_runningActionsCount = 0;
var obj4432_onTap_loopCount = 0;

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
		
obj4446_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4446_onTap_activeActionGroupIndex = -1;
		$("#obj4446").trigger("obj4446_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4446) {
				console.warn("de-queueing event obj4446." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4446").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4446_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_4456();
function goToPage_4456() {
	window.obj4446_onTap_runningActionsCount = obj4446_onTap_runningActionsCount + 1;

	$("#anchor179")[0].click();
	window.obj4446_onTap_runningActionsCount = window.obj4446_onTap_runningActionsCount - 1;

if (window.obj4446_onTap_runningActionsCount < 0) {
	window.obj4446_onTap_runningActionsCount = 0;
} else if (window.obj4446_onTap_runningActionsCount == 0) {
	obj4446_onTap_actionGroup1();
}
}













































};
obj4446_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj4446_onTap_activeActionGroupIndex = -1;
		$("#obj4446").trigger("obj4446_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4446) {
				console.warn("de-queueing event obj4446." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4446").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4446_onTap_activeActionGroupIndex = 1;
	














































};
obj4411_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4411_onTap_activeActionGroupIndex = -1;
		$("#obj4411").trigger("obj4411_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4411) {
				console.warn("de-queueing event obj4411." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4411").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4411_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_4413();
function goToPage_4413() {
	window.obj4411_onTap_runningActionsCount = obj4411_onTap_runningActionsCount + 1;

	$("#anchor181")[0].click();
	window.obj4411_onTap_runningActionsCount = window.obj4411_onTap_runningActionsCount - 1;

if (window.obj4411_onTap_runningActionsCount < 0) {
	window.obj4411_onTap_runningActionsCount = 0;
} else if (window.obj4411_onTap_runningActionsCount == 0) {
	obj4411_onTap_actionGroup1();
}
}













































};
obj4411_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj4411_onTap_activeActionGroupIndex = -1;
		$("#obj4411").trigger("obj4411_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4411) {
				console.warn("de-queueing event obj4411." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4411").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4411_onTap_activeActionGroupIndex = 1;
	














































};
obj4414_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4414_onTap_activeActionGroupIndex = -1;
		$("#obj4414").trigger("obj4414_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4414) {
				console.warn("de-queueing event obj4414." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4414").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4414_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_4416();
function goToPage_4416() {
	window.obj4414_onTap_runningActionsCount = obj4414_onTap_runningActionsCount + 1;

	$("#anchor182")[0].click();
	window.obj4414_onTap_runningActionsCount = window.obj4414_onTap_runningActionsCount - 1;

if (window.obj4414_onTap_runningActionsCount < 0) {
	window.obj4414_onTap_runningActionsCount = 0;
} else if (window.obj4414_onTap_runningActionsCount == 0) {
	obj4414_onTap_actionGroup1();
}
}













































};
obj4414_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj4414_onTap_activeActionGroupIndex = -1;
		$("#obj4414").trigger("obj4414_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4414) {
				console.warn("de-queueing event obj4414." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4414").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4414_onTap_activeActionGroupIndex = 1;
	














































};
obj4420_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4420_onTap_activeActionGroupIndex = -1;
		$("#obj4420").trigger("obj4420_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4420) {
				console.warn("de-queueing event obj4420." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4420").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4420_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj5174
(function(){
	window.obj4420_onTap_runningActionsCount = obj4420_onTap_runningActionsCount + 1;


	var selector = "#obj5174";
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
					window.obj4420_onTap_runningActionsCount = window.obj4420_onTap_runningActionsCount - 1;

if (window.obj4420_onTap_runningActionsCount < 0) {
	window.obj4420_onTap_runningActionsCount = 0;
} else if (window.obj4420_onTap_runningActionsCount == 0) {
	obj4420_onTap_actionGroup1();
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
				window.obj4420_onTap_runningActionsCount = window.obj4420_onTap_runningActionsCount - 1;

if (window.obj4420_onTap_runningActionsCount < 0) {
	window.obj4420_onTap_runningActionsCount = 0;
} else if (window.obj4420_onTap_runningActionsCount == 0) {
	obj4420_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj4420_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4420_onTap_activeActionGroupIndex = -1;
		$("#obj4420").trigger("obj4420_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4420) {
				console.warn("de-queueing event obj4420." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4420").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4420_onTap_activeActionGroupIndex = 1;
	







//	action: playMovie
//	target: obj5174 
playMovie_4423();
function playMovie_4423() {
	window.obj4420_onTap_runningActionsCount = obj4420_onTap_runningActionsCount + 1;

	var myVideo = $("#obj5174")[0];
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
		    window.obj4420_onTap_runningActionsCount = window.obj4420_onTap_runningActionsCount - 1;

if (window.obj4420_onTap_runningActionsCount < 0) {
	window.obj4420_onTap_runningActionsCount = 0;
} else if (window.obj4420_onTap_runningActionsCount == 0) {
	obj4420_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj4420_onTap_runningActionsCount = window.obj4420_onTap_runningActionsCount - 1;

if (window.obj4420_onTap_runningActionsCount < 0) {
	window.obj4420_onTap_runningActionsCount = 0;
} else if (window.obj4420_onTap_runningActionsCount == 0) {
	obj4420_onTap_actionGroup2();
}
	}
}






































};
obj4420_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4420_onTap_activeActionGroupIndex = -1;
		$("#obj4420").trigger("obj4420_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4420) {
				console.warn("de-queueing event obj4420." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4420").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4420_onTap_activeActionGroupIndex = 2;
	


//	action: show 
//	selector: #obj4426
(function(){
	window.obj4420_onTap_runningActionsCount = obj4420_onTap_runningActionsCount + 1;


	var selector = "#obj4426";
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
					window.obj4420_onTap_runningActionsCount = window.obj4420_onTap_runningActionsCount - 1;

if (window.obj4420_onTap_runningActionsCount < 0) {
	window.obj4420_onTap_runningActionsCount = 0;
} else if (window.obj4420_onTap_runningActionsCount == 0) {
	obj4420_onTap_actionGroup3();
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
				window.obj4420_onTap_runningActionsCount = window.obj4420_onTap_runningActionsCount - 1;

if (window.obj4420_onTap_runningActionsCount < 0) {
	window.obj4420_onTap_runningActionsCount = 0;
} else if (window.obj4420_onTap_runningActionsCount == 0) {
	obj4420_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj4420_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4420_onTap_activeActionGroupIndex = -1;
		$("#obj4420").trigger("obj4420_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4420) {
				console.warn("de-queueing event obj4420." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4420").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4420_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj4420 
hide_4425();
function hide_4425() {
	var selector = "#obj4420";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj4420_onTap_runningActionsCount = obj4420_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj4420_onTap_runningActionsCount = window.obj4420_onTap_runningActionsCount - 1;

if (window.obj4420_onTap_runningActionsCount < 0) {
	window.obj4420_onTap_runningActionsCount = 0;
} else if (window.obj4420_onTap_runningActionsCount == 0) {
	obj4420_onTap_actionGroup4();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_4425(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj4420_onTap_runningActionsCount = window.obj4420_onTap_runningActionsCount - 1;

if (window.obj4420_onTap_runningActionsCount < 0) {
	window.obj4420_onTap_runningActionsCount = 0;
} else if (window.obj4420_onTap_runningActionsCount == 0) {
	obj4420_onTap_actionGroup4();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj4420_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj4420_onTap_activeActionGroupIndex = -1;
		$("#obj4420").trigger("obj4420_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4420) {
				console.warn("de-queueing event obj4420." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4420").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4420_onTap_activeActionGroupIndex = 4;
	














































};
obj4426_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4426_onTap_activeActionGroupIndex = -1;
		$("#obj4426").trigger("obj4426_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4426) {
				console.warn("de-queueing event obj4426." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4426").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4426_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj4420
(function(){
	window.obj4426_onTap_runningActionsCount = obj4426_onTap_runningActionsCount + 1;


	var selector = "#obj4420";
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
					window.obj4426_onTap_runningActionsCount = window.obj4426_onTap_runningActionsCount - 1;

if (window.obj4426_onTap_runningActionsCount < 0) {
	window.obj4426_onTap_runningActionsCount = 0;
} else if (window.obj4426_onTap_runningActionsCount == 0) {
	obj4426_onTap_actionGroup1();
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
				window.obj4426_onTap_runningActionsCount = window.obj4426_onTap_runningActionsCount - 1;

if (window.obj4426_onTap_runningActionsCount < 0) {
	window.obj4426_onTap_runningActionsCount = 0;
} else if (window.obj4426_onTap_runningActionsCount == 0) {
	obj4426_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj4426_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4426_onTap_activeActionGroupIndex = -1;
		$("#obj4426").trigger("obj4426_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4426) {
				console.warn("de-queueing event obj4426." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4426").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4426_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj4426 
hide_4429();
function hide_4429() {
	var selector = "#obj4426";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj4426_onTap_runningActionsCount = obj4426_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj4426_onTap_runningActionsCount = window.obj4426_onTap_runningActionsCount - 1;

if (window.obj4426_onTap_runningActionsCount < 0) {
	window.obj4426_onTap_runningActionsCount = 0;
} else if (window.obj4426_onTap_runningActionsCount == 0) {
	obj4426_onTap_actionGroup2();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_4429(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj4426_onTap_runningActionsCount = window.obj4426_onTap_runningActionsCount - 1;

if (window.obj4426_onTap_runningActionsCount < 0) {
	window.obj4426_onTap_runningActionsCount = 0;
} else if (window.obj4426_onTap_runningActionsCount == 0) {
	obj4426_onTap_actionGroup2();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj4426_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4426_onTap_activeActionGroupIndex = -1;
		$("#obj4426").trigger("obj4426_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4426) {
				console.warn("de-queueing event obj4426." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4426").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4426_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj5174 
hide_4430();
function hide_4430() {
	var selector = "#obj5174";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj4426_onTap_runningActionsCount = obj4426_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj4426_onTap_runningActionsCount = window.obj4426_onTap_runningActionsCount - 1;

if (window.obj4426_onTap_runningActionsCount < 0) {
	window.obj4426_onTap_runningActionsCount = 0;
} else if (window.obj4426_onTap_runningActionsCount == 0) {
	obj4426_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_4430(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj4426_onTap_runningActionsCount = window.obj4426_onTap_runningActionsCount - 1;

if (window.obj4426_onTap_runningActionsCount < 0) {
	window.obj4426_onTap_runningActionsCount = 0;
} else if (window.obj4426_onTap_runningActionsCount == 0) {
	obj4426_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}







//	action: stopMovie 
//	target: obj5174 
stopMovie_4431();
function stopMovie_4431() {
	window.obj4426_onTap_runningActionsCount = obj4426_onTap_runningActionsCount + 1;

	var myVideo = $("#obj5174")[0];
	myVideo.pause();
	window.obj4426_onTap_runningActionsCount = window.obj4426_onTap_runningActionsCount - 1;

if (window.obj4426_onTap_runningActionsCount < 0) {
	window.obj4426_onTap_runningActionsCount = 0;
} else if (window.obj4426_onTap_runningActionsCount == 0) {
	obj4426_onTap_actionGroup3();
}
}




































};
obj4426_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj4426_onTap_activeActionGroupIndex = -1;
		$("#obj4426").trigger("obj4426_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4426) {
				console.warn("de-queueing event obj4426." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4426").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4426_onTap_activeActionGroupIndex = 3;
	














































};
obj4432_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4432_onTap_activeActionGroupIndex = -1;
		$("#obj4432").trigger("obj4432_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4432) {
				console.warn("de-queueing event obj4432." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4432").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4432_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_4435();
function goToPage_4435() {
	window.obj4432_onTap_runningActionsCount = obj4432_onTap_runningActionsCount + 1;

	$("#anchor183")[0].click();
	window.obj4432_onTap_runningActionsCount = window.obj4432_onTap_runningActionsCount - 1;

if (window.obj4432_onTap_runningActionsCount < 0) {
	window.obj4432_onTap_runningActionsCount = 0;
} else if (window.obj4432_onTap_runningActionsCount == 0) {
	obj4432_onTap_actionGroup1();
}
}













































};
obj4432_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj4432_onTap_activeActionGroupIndex = -1;
		$("#obj4432").trigger("obj4432_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4432) {
				console.warn("de-queueing event obj4432." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4432").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4432_onTap_activeActionGroupIndex = 1;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		






























































/*
 *
 *   obj4446: Event Touch Down
 *
 */

$("#obj4446").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj4446_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj4446_onTap is still running");
	return;
}
var obj4446_onTap_runningActionsCount = 0;
var obj4446_onTap_loopCount = 0;
obj4446_onTap_actionGroup0();
});

















































































































/*
 *
 *   obj4411: Event Touch Down
 *
 */

$("#obj4411").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj4411_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj4411_onTap is still running");
	return;
}
var obj4411_onTap_runningActionsCount = 0;
var obj4411_onTap_loopCount = 0;
obj4411_onTap_actionGroup0();
});


















/*
 *
 *   obj4414: Event Touch Down
 *
 */

$("#obj4414").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj4414_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj4414_onTap is still running");
	return;
}
var obj4414_onTap_runningActionsCount = 0;
var obj4414_onTap_loopCount = 0;
obj4414_onTap_actionGroup0();
});





































/*
 *
 *   obj4420: Event Touch Down
 *
 */

$("#obj4420").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj4420_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj4420_onTap is still running");
	return;
}
var obj4420_onTap_runningActionsCount = 0;
var obj4420_onTap_loopCount = 0;
obj4420_onTap_actionGroup0();
});


















/*
 *
 *   obj4426: Event Touch Down
 *
 */

$("#obj4426").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj4426_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj4426_onTap is still running");
	return;
}
var obj4426_onTap_runningActionsCount = 0;
var obj4426_onTap_loopCount = 0;
obj4426_onTap_actionGroup0();
});


















/*
 *
 *   obj4432: Event Touch Down
 *
 */

$("#obj4432").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj4432_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj4432_onTap is still running");
	return;
}
var obj4432_onTap_runningActionsCount = 0;
var obj4432_onTap_loopCount = 0;
obj4432_onTap_actionGroup0();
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
	
$("#obj4436").trigger('SCEventShow');
$("#obj4440").trigger('SCEventShow');
$("#obj4444").trigger('SCEventShow');
$("#obj4446").trigger('SCEventShow');
$("#obj6656").trigger('SCEventShow');
$("#obj4438").trigger('SCEventShow');
$("#obj4442").trigger('SCEventShow');
$("#obj4409").trigger('SCEventShow');
$("#obj4411").trigger('SCEventShow');
$("#obj4414").trigger('SCEventShow');
$("#obj4417").trigger('SCEventShow');
$("#obj4420").trigger('SCEventShow');
$("#obj4432").trigger('SCEventShow');
	

});