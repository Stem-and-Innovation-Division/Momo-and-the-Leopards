pubcoder.projectID = pubcoder.projectID || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.id = pubcoder.project.id || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.title = pubcoder.project.title || "Momo and the Leopards";
pubcoder.page.id = pubcoder.page.id || 4288;
pubcoder.page.title = pubcoder.page.title || "Glossary quietly";
pubcoder.page.number = pubcoder.page.number || 22;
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
var obj4326_onTap_activeActionGroupIndex = -1;
var obj4326_onTap_runningActionsCount = 0;
var obj4326_onTap_loopCount = 0;
var obj4291_onTap_activeActionGroupIndex = -1;
var obj4291_onTap_runningActionsCount = 0;
var obj4291_onTap_loopCount = 0;
var obj4294_onTap_activeActionGroupIndex = -1;
var obj4294_onTap_runningActionsCount = 0;
var obj4294_onTap_loopCount = 0;
var obj4300_onTap_activeActionGroupIndex = -1;
var obj4300_onTap_runningActionsCount = 0;
var obj4300_onTap_loopCount = 0;
var obj4306_onTap_activeActionGroupIndex = -1;
var obj4306_onTap_runningActionsCount = 0;
var obj4306_onTap_loopCount = 0;
var obj4312_onTap_activeActionGroupIndex = -1;
var obj4312_onTap_runningActionsCount = 0;
var obj4312_onTap_loopCount = 0;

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
		
obj4326_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4326_onTap_activeActionGroupIndex = -1;
		$("#obj4326").trigger("obj4326_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4326) {
				console.warn("de-queueing event obj4326." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4326").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4326_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_4453();
function goToPage_4453() {
	window.obj4326_onTap_runningActionsCount = obj4326_onTap_runningActionsCount + 1;

	$("#anchor158")[0].click();
	window.obj4326_onTap_runningActionsCount = window.obj4326_onTap_runningActionsCount - 1;

if (window.obj4326_onTap_runningActionsCount < 0) {
	window.obj4326_onTap_runningActionsCount = 0;
} else if (window.obj4326_onTap_runningActionsCount == 0) {
	obj4326_onTap_actionGroup1();
}
}













































};
obj4326_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj4326_onTap_activeActionGroupIndex = -1;
		$("#obj4326").trigger("obj4326_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4326) {
				console.warn("de-queueing event obj4326." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4326").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4326_onTap_activeActionGroupIndex = 1;
	














































};
obj4291_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4291_onTap_activeActionGroupIndex = -1;
		$("#obj4291").trigger("obj4291_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4291) {
				console.warn("de-queueing event obj4291." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4291").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4291_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_4293();
function goToPage_4293() {
	window.obj4291_onTap_runningActionsCount = obj4291_onTap_runningActionsCount + 1;

	$("#anchor160")[0].click();
	window.obj4291_onTap_runningActionsCount = window.obj4291_onTap_runningActionsCount - 1;

if (window.obj4291_onTap_runningActionsCount < 0) {
	window.obj4291_onTap_runningActionsCount = 0;
} else if (window.obj4291_onTap_runningActionsCount == 0) {
	obj4291_onTap_actionGroup1();
}
}













































};
obj4291_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj4291_onTap_activeActionGroupIndex = -1;
		$("#obj4291").trigger("obj4291_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4291) {
				console.warn("de-queueing event obj4291." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4291").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4291_onTap_activeActionGroupIndex = 1;
	














































};
obj4294_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4294_onTap_activeActionGroupIndex = -1;
		$("#obj4294").trigger("obj4294_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4294) {
				console.warn("de-queueing event obj4294." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4294").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4294_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_4296();
function goToPage_4296() {
	window.obj4294_onTap_runningActionsCount = obj4294_onTap_runningActionsCount + 1;

	$("#anchor161")[0].click();
	window.obj4294_onTap_runningActionsCount = window.obj4294_onTap_runningActionsCount - 1;

if (window.obj4294_onTap_runningActionsCount < 0) {
	window.obj4294_onTap_runningActionsCount = 0;
} else if (window.obj4294_onTap_runningActionsCount == 0) {
	obj4294_onTap_actionGroup1();
}
}













































};
obj4294_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj4294_onTap_activeActionGroupIndex = -1;
		$("#obj4294").trigger("obj4294_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4294) {
				console.warn("de-queueing event obj4294." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4294").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4294_onTap_activeActionGroupIndex = 1;
	














































};
obj4300_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4300_onTap_activeActionGroupIndex = -1;
		$("#obj4300").trigger("obj4300_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4300) {
				console.warn("de-queueing event obj4300." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4300").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4300_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj5165
(function(){
	window.obj4300_onTap_runningActionsCount = obj4300_onTap_runningActionsCount + 1;


	var selector = "#obj5165";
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
					window.obj4300_onTap_runningActionsCount = window.obj4300_onTap_runningActionsCount - 1;

if (window.obj4300_onTap_runningActionsCount < 0) {
	window.obj4300_onTap_runningActionsCount = 0;
} else if (window.obj4300_onTap_runningActionsCount == 0) {
	obj4300_onTap_actionGroup1();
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
				window.obj4300_onTap_runningActionsCount = window.obj4300_onTap_runningActionsCount - 1;

if (window.obj4300_onTap_runningActionsCount < 0) {
	window.obj4300_onTap_runningActionsCount = 0;
} else if (window.obj4300_onTap_runningActionsCount == 0) {
	obj4300_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj4300_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4300_onTap_activeActionGroupIndex = -1;
		$("#obj4300").trigger("obj4300_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4300) {
				console.warn("de-queueing event obj4300." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4300").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4300_onTap_activeActionGroupIndex = 1;
	







//	action: playMovie
//	target: obj5165 
playMovie_4303();
function playMovie_4303() {
	window.obj4300_onTap_runningActionsCount = obj4300_onTap_runningActionsCount + 1;

	var myVideo = $("#obj5165")[0];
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
		    window.obj4300_onTap_runningActionsCount = window.obj4300_onTap_runningActionsCount - 1;

if (window.obj4300_onTap_runningActionsCount < 0) {
	window.obj4300_onTap_runningActionsCount = 0;
} else if (window.obj4300_onTap_runningActionsCount == 0) {
	obj4300_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj4300_onTap_runningActionsCount = window.obj4300_onTap_runningActionsCount - 1;

if (window.obj4300_onTap_runningActionsCount < 0) {
	window.obj4300_onTap_runningActionsCount = 0;
} else if (window.obj4300_onTap_runningActionsCount == 0) {
	obj4300_onTap_actionGroup2();
}
	}
}






































};
obj4300_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4300_onTap_activeActionGroupIndex = -1;
		$("#obj4300").trigger("obj4300_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4300) {
				console.warn("de-queueing event obj4300." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4300").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4300_onTap_activeActionGroupIndex = 2;
	


//	action: show 
//	selector: #obj4306
(function(){
	window.obj4300_onTap_runningActionsCount = obj4300_onTap_runningActionsCount + 1;


	var selector = "#obj4306";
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
					window.obj4300_onTap_runningActionsCount = window.obj4300_onTap_runningActionsCount - 1;

if (window.obj4300_onTap_runningActionsCount < 0) {
	window.obj4300_onTap_runningActionsCount = 0;
} else if (window.obj4300_onTap_runningActionsCount == 0) {
	obj4300_onTap_actionGroup3();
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
				window.obj4300_onTap_runningActionsCount = window.obj4300_onTap_runningActionsCount - 1;

if (window.obj4300_onTap_runningActionsCount < 0) {
	window.obj4300_onTap_runningActionsCount = 0;
} else if (window.obj4300_onTap_runningActionsCount == 0) {
	obj4300_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj4300_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4300_onTap_activeActionGroupIndex = -1;
		$("#obj4300").trigger("obj4300_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4300) {
				console.warn("de-queueing event obj4300." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4300").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4300_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj4300 
hide_4305();
function hide_4305() {
	var selector = "#obj4300";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj4300_onTap_runningActionsCount = obj4300_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj4300_onTap_runningActionsCount = window.obj4300_onTap_runningActionsCount - 1;

if (window.obj4300_onTap_runningActionsCount < 0) {
	window.obj4300_onTap_runningActionsCount = 0;
} else if (window.obj4300_onTap_runningActionsCount == 0) {
	obj4300_onTap_actionGroup4();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_4305(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj4300_onTap_runningActionsCount = window.obj4300_onTap_runningActionsCount - 1;

if (window.obj4300_onTap_runningActionsCount < 0) {
	window.obj4300_onTap_runningActionsCount = 0;
} else if (window.obj4300_onTap_runningActionsCount == 0) {
	obj4300_onTap_actionGroup4();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj4300_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj4300_onTap_activeActionGroupIndex = -1;
		$("#obj4300").trigger("obj4300_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4300) {
				console.warn("de-queueing event obj4300." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4300").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4300_onTap_activeActionGroupIndex = 4;
	














































};
obj4306_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4306_onTap_activeActionGroupIndex = -1;
		$("#obj4306").trigger("obj4306_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4306) {
				console.warn("de-queueing event obj4306." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4306").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4306_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj4300
(function(){
	window.obj4306_onTap_runningActionsCount = obj4306_onTap_runningActionsCount + 1;


	var selector = "#obj4300";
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
					window.obj4306_onTap_runningActionsCount = window.obj4306_onTap_runningActionsCount - 1;

if (window.obj4306_onTap_runningActionsCount < 0) {
	window.obj4306_onTap_runningActionsCount = 0;
} else if (window.obj4306_onTap_runningActionsCount == 0) {
	obj4306_onTap_actionGroup1();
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
				window.obj4306_onTap_runningActionsCount = window.obj4306_onTap_runningActionsCount - 1;

if (window.obj4306_onTap_runningActionsCount < 0) {
	window.obj4306_onTap_runningActionsCount = 0;
} else if (window.obj4306_onTap_runningActionsCount == 0) {
	obj4306_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj4306_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4306_onTap_activeActionGroupIndex = -1;
		$("#obj4306").trigger("obj4306_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4306) {
				console.warn("de-queueing event obj4306." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4306").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4306_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj4306 
hide_4309();
function hide_4309() {
	var selector = "#obj4306";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj4306_onTap_runningActionsCount = obj4306_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj4306_onTap_runningActionsCount = window.obj4306_onTap_runningActionsCount - 1;

if (window.obj4306_onTap_runningActionsCount < 0) {
	window.obj4306_onTap_runningActionsCount = 0;
} else if (window.obj4306_onTap_runningActionsCount == 0) {
	obj4306_onTap_actionGroup2();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_4309(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj4306_onTap_runningActionsCount = window.obj4306_onTap_runningActionsCount - 1;

if (window.obj4306_onTap_runningActionsCount < 0) {
	window.obj4306_onTap_runningActionsCount = 0;
} else if (window.obj4306_onTap_runningActionsCount == 0) {
	obj4306_onTap_actionGroup2();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj4306_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4306_onTap_activeActionGroupIndex = -1;
		$("#obj4306").trigger("obj4306_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4306) {
				console.warn("de-queueing event obj4306." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4306").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4306_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj5165 
hide_4310();
function hide_4310() {
	var selector = "#obj5165";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj4306_onTap_runningActionsCount = obj4306_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj4306_onTap_runningActionsCount = window.obj4306_onTap_runningActionsCount - 1;

if (window.obj4306_onTap_runningActionsCount < 0) {
	window.obj4306_onTap_runningActionsCount = 0;
} else if (window.obj4306_onTap_runningActionsCount == 0) {
	obj4306_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_4310(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj4306_onTap_runningActionsCount = window.obj4306_onTap_runningActionsCount - 1;

if (window.obj4306_onTap_runningActionsCount < 0) {
	window.obj4306_onTap_runningActionsCount = 0;
} else if (window.obj4306_onTap_runningActionsCount == 0) {
	obj4306_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}







//	action: stopMovie 
//	target: obj5165 
stopMovie_4311();
function stopMovie_4311() {
	window.obj4306_onTap_runningActionsCount = obj4306_onTap_runningActionsCount + 1;

	var myVideo = $("#obj5165")[0];
	myVideo.pause();
	window.obj4306_onTap_runningActionsCount = window.obj4306_onTap_runningActionsCount - 1;

if (window.obj4306_onTap_runningActionsCount < 0) {
	window.obj4306_onTap_runningActionsCount = 0;
} else if (window.obj4306_onTap_runningActionsCount == 0) {
	obj4306_onTap_actionGroup3();
}
}




































};
obj4306_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj4306_onTap_activeActionGroupIndex = -1;
		$("#obj4306").trigger("obj4306_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4306) {
				console.warn("de-queueing event obj4306." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4306").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4306_onTap_activeActionGroupIndex = 3;
	














































};
obj4312_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj4312_onTap_activeActionGroupIndex = -1;
		$("#obj4312").trigger("obj4312_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4312) {
				console.warn("de-queueing event obj4312." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4312").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4312_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_4315();
function goToPage_4315() {
	window.obj4312_onTap_runningActionsCount = obj4312_onTap_runningActionsCount + 1;

	$("#anchor162")[0].click();
	window.obj4312_onTap_runningActionsCount = window.obj4312_onTap_runningActionsCount - 1;

if (window.obj4312_onTap_runningActionsCount < 0) {
	window.obj4312_onTap_runningActionsCount = 0;
} else if (window.obj4312_onTap_runningActionsCount == 0) {
	obj4312_onTap_actionGroup1();
}
}













































};
obj4312_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj4312_onTap_activeActionGroupIndex = -1;
		$("#obj4312").trigger("obj4312_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 4312) {
				console.warn("de-queueing event obj4312." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj4312").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj4312_onTap_activeActionGroupIndex = 1;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		






























































/*
 *
 *   obj4326: Event Touch Down
 *
 */

$("#obj4326").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj4326_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj4326_onTap is still running");
	return;
}
var obj4326_onTap_runningActionsCount = 0;
var obj4326_onTap_loopCount = 0;
obj4326_onTap_actionGroup0();
});

















































































































/*
 *
 *   obj4291: Event Touch Down
 *
 */

$("#obj4291").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj4291_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj4291_onTap is still running");
	return;
}
var obj4291_onTap_runningActionsCount = 0;
var obj4291_onTap_loopCount = 0;
obj4291_onTap_actionGroup0();
});


















/*
 *
 *   obj4294: Event Touch Down
 *
 */

$("#obj4294").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj4294_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj4294_onTap is still running");
	return;
}
var obj4294_onTap_runningActionsCount = 0;
var obj4294_onTap_loopCount = 0;
obj4294_onTap_actionGroup0();
});





































/*
 *
 *   obj4300: Event Touch Down
 *
 */

$("#obj4300").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj4300_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj4300_onTap is still running");
	return;
}
var obj4300_onTap_runningActionsCount = 0;
var obj4300_onTap_loopCount = 0;
obj4300_onTap_actionGroup0();
});


















/*
 *
 *   obj4306: Event Touch Down
 *
 */

$("#obj4306").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj4306_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj4306_onTap is still running");
	return;
}
var obj4306_onTap_runningActionsCount = 0;
var obj4306_onTap_loopCount = 0;
obj4306_onTap_actionGroup0();
});


















/*
 *
 *   obj4312: Event Touch Down
 *
 */

$("#obj4312").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj4312_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj4312_onTap is still running");
	return;
}
var obj4312_onTap_runningActionsCount = 0;
var obj4312_onTap_loopCount = 0;
obj4312_onTap_actionGroup0();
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
	
$("#obj4316").trigger('SCEventShow');
$("#obj4320").trigger('SCEventShow');
$("#obj4324").trigger('SCEventShow');
$("#obj4326").trigger('SCEventShow');
$("#obj6647").trigger('SCEventShow');
$("#obj4318").trigger('SCEventShow');
$("#obj4322").trigger('SCEventShow');
$("#obj4289").trigger('SCEventShow');
$("#obj4291").trigger('SCEventShow');
$("#obj4294").trigger('SCEventShow');
$("#obj4297").trigger('SCEventShow');
$("#obj4300").trigger('SCEventShow');
$("#obj4312").trigger('SCEventShow');
	

});