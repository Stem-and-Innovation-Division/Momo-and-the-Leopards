pubcoder.projectID = pubcoder.projectID || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.id = pubcoder.project.id || "CA4D5F4D0C0F7346BF070E79659C9BC1";
pubcoder.project.title = pubcoder.project.title || "Momo and the Leopards";
pubcoder.page.id = pubcoder.page.id || 2;
pubcoder.page.title = pubcoder.page.title || "Title Page";
pubcoder.page.number = pubcoder.page.number || 1;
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
var obj989_onTap_activeActionGroupIndex = -1;
var obj989_onTap_runningActionsCount = 0;
var obj989_onTap_loopCount = 0;
var obj960_onTap_activeActionGroupIndex = -1;
var obj960_onTap_runningActionsCount = 0;
var obj960_onTap_loopCount = 0;
var obj969_onTap_activeActionGroupIndex = -1;
var obj969_onTap_runningActionsCount = 0;
var obj969_onTap_loopCount = 0;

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
		
obj989_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj989_onTap_activeActionGroupIndex = -1;
		$("#obj989").trigger("obj989_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 989) {
				console.warn("de-queueing event obj989." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj989").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj989_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3013();
function goToPage_3013() {
	window.obj989_onTap_runningActionsCount = obj989_onTap_runningActionsCount + 1;

	$("#anchor16")[0].click();
	window.obj989_onTap_runningActionsCount = window.obj989_onTap_runningActionsCount - 1;

if (window.obj989_onTap_runningActionsCount < 0) {
	window.obj989_onTap_runningActionsCount = 0;
} else if (window.obj989_onTap_runningActionsCount == 0) {
	obj989_onTap_actionGroup1();
}
}













































};
obj989_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj989_onTap_activeActionGroupIndex = -1;
		$("#obj989").trigger("obj989_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 989) {
				console.warn("de-queueing event obj989." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj989").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj989_onTap_activeActionGroupIndex = 1;
	














































};
obj960_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj960_onTap_activeActionGroupIndex = -1;
		$("#obj960").trigger("obj960_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 960) {
				console.warn("de-queueing event obj960." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj960").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj960_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj1920 
hide_2965();
function hide_2965() {
	var selector = "#obj1920";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj960_onTap_runningActionsCount = obj960_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 0;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj960_onTap_runningActionsCount = window.obj960_onTap_runningActionsCount - 1;

if (window.obj960_onTap_runningActionsCount < 0) {
	window.obj960_onTap_runningActionsCount = 0;
} else if (window.obj960_onTap_runningActionsCount == 0) {
	obj960_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_2965(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj960_onTap_runningActionsCount = window.obj960_onTap_runningActionsCount - 1;

if (window.obj960_onTap_runningActionsCount < 0) {
	window.obj960_onTap_runningActionsCount = 0;
} else if (window.obj960_onTap_runningActionsCount == 0) {
	obj960_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: hide
//	selector: obj#obj960 
hide_974();
function hide_974() {
	var selector = "#obj960";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj960_onTap_runningActionsCount = obj960_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj960_onTap_runningActionsCount = window.obj960_onTap_runningActionsCount - 1;

if (window.obj960_onTap_runningActionsCount < 0) {
	window.obj960_onTap_runningActionsCount = 0;
} else if (window.obj960_onTap_runningActionsCount == 0) {
	obj960_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_974(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj960_onTap_runningActionsCount = window.obj960_onTap_runningActionsCount - 1;

if (window.obj960_onTap_runningActionsCount < 0) {
	window.obj960_onTap_runningActionsCount = 0;
} else if (window.obj960_onTap_runningActionsCount == 0) {
	obj960_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: show 
//	selector: #obj2960
(function(){
	window.obj960_onTap_runningActionsCount = obj960_onTap_runningActionsCount + 1;


	var selector = "#obj2960";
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
					window.obj960_onTap_runningActionsCount = window.obj960_onTap_runningActionsCount - 1;

if (window.obj960_onTap_runningActionsCount < 0) {
	window.obj960_onTap_runningActionsCount = 0;
} else if (window.obj960_onTap_runningActionsCount == 0) {
	obj960_onTap_actionGroup1();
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
				window.obj960_onTap_runningActionsCount = window.obj960_onTap_runningActionsCount - 1;

if (window.obj960_onTap_runningActionsCount < 0) {
	window.obj960_onTap_runningActionsCount = 0;
} else if (window.obj960_onTap_runningActionsCount == 0) {
	obj960_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();
//	action: show 
//	selector: #obj969
(function(){
	window.obj960_onTap_runningActionsCount = obj960_onTap_runningActionsCount + 1;


	var selector = "#obj969";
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
	
		var animationType = "fadeIn";
		var animationDurationMs = 1000;
		var animationIterationCount = "1";
	
		if ($(element).css("display") == "block" || animationType == "" || animationDurationMs == 0) {
			setTimeout(function() {
				$(element).css("display", "block");
				if (isLast) {
					window.obj960_onTap_runningActionsCount = window.obj960_onTap_runningActionsCount - 1;

if (window.obj960_onTap_runningActionsCount < 0) {
	window.obj960_onTap_runningActionsCount = 0;
} else if (window.obj960_onTap_runningActionsCount == 0) {
	obj960_onTap_actionGroup1();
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
				window.obj960_onTap_runningActionsCount = window.obj960_onTap_runningActionsCount - 1;

if (window.obj960_onTap_runningActionsCount < 0) {
	window.obj960_onTap_runningActionsCount = 0;
} else if (window.obj960_onTap_runningActionsCount == 0) {
	obj960_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();




//	action: playMovie
//	target: obj2960 
playMovie_972();
function playMovie_972() {
	window.obj960_onTap_runningActionsCount = obj960_onTap_runningActionsCount + 1;

	var myVideo = $("#obj2960")[0];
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
		    window.obj960_onTap_runningActionsCount = window.obj960_onTap_runningActionsCount - 1;

if (window.obj960_onTap_runningActionsCount < 0) {
	window.obj960_onTap_runningActionsCount = 0;
} else if (window.obj960_onTap_runningActionsCount == 0) {
	obj960_onTap_actionGroup1();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj960_onTap_runningActionsCount = window.obj960_onTap_runningActionsCount - 1;

if (window.obj960_onTap_runningActionsCount < 0) {
	window.obj960_onTap_runningActionsCount = 0;
} else if (window.obj960_onTap_runningActionsCount == 0) {
	obj960_onTap_actionGroup1();
}
	}
}






































};
obj960_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj960_onTap_activeActionGroupIndex = -1;
		$("#obj960").trigger("obj960_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 960) {
				console.warn("de-queueing event obj960." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj960").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj960_onTap_activeActionGroupIndex = 1;
	














































};
obj969_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj969_onTap_activeActionGroupIndex = -1;
		$("#obj969").trigger("obj969_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 969) {
				console.warn("de-queueing event obj969." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj969").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj969_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj969 
hide_976();
function hide_976() {
	var selector = "#obj969";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj969_onTap_runningActionsCount = obj969_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj969_onTap_runningActionsCount = window.obj969_onTap_runningActionsCount - 1;

if (window.obj969_onTap_runningActionsCount < 0) {
	window.obj969_onTap_runningActionsCount = 0;
} else if (window.obj969_onTap_runningActionsCount == 0) {
	obj969_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_976(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj969_onTap_runningActionsCount = window.obj969_onTap_runningActionsCount - 1;

if (window.obj969_onTap_runningActionsCount < 0) {
	window.obj969_onTap_runningActionsCount = 0;
} else if (window.obj969_onTap_runningActionsCount == 0) {
	obj969_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: show 
//	selector: #obj960
(function(){
	window.obj969_onTap_runningActionsCount = obj969_onTap_runningActionsCount + 1;


	var selector = "#obj960";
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
					window.obj969_onTap_runningActionsCount = window.obj969_onTap_runningActionsCount - 1;

if (window.obj969_onTap_runningActionsCount < 0) {
	window.obj969_onTap_runningActionsCount = 0;
} else if (window.obj969_onTap_runningActionsCount == 0) {
	obj969_onTap_actionGroup1();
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
				window.obj969_onTap_runningActionsCount = window.obj969_onTap_runningActionsCount - 1;

if (window.obj969_onTap_runningActionsCount < 0) {
	window.obj969_onTap_runningActionsCount = 0;
} else if (window.obj969_onTap_runningActionsCount == 0) {
	obj969_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj969_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj969_onTap_activeActionGroupIndex = -1;
		$("#obj969").trigger("obj969_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 969) {
				console.warn("de-queueing event obj969." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj969").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj969_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj2960 
hide_978();
function hide_978() {
	var selector = "#obj2960";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj969_onTap_runningActionsCount = obj969_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj969_onTap_runningActionsCount = window.obj969_onTap_runningActionsCount - 1;

if (window.obj969_onTap_runningActionsCount < 0) {
	window.obj969_onTap_runningActionsCount = 0;
} else if (window.obj969_onTap_runningActionsCount == 0) {
	obj969_onTap_actionGroup2();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_978(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj969_onTap_runningActionsCount = window.obj969_onTap_runningActionsCount - 1;

if (window.obj969_onTap_runningActionsCount < 0) {
	window.obj969_onTap_runningActionsCount = 0;
} else if (window.obj969_onTap_runningActionsCount == 0) {
	obj969_onTap_actionGroup2();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}







//	action: stopMovie 
//	target: obj2960 
stopMovie_979();
function stopMovie_979() {
	window.obj969_onTap_runningActionsCount = obj969_onTap_runningActionsCount + 1;

	var myVideo = $("#obj2960")[0];
	myVideo.pause();
	window.obj969_onTap_runningActionsCount = window.obj969_onTap_runningActionsCount - 1;

if (window.obj969_onTap_runningActionsCount < 0) {
	window.obj969_onTap_runningActionsCount = 0;
} else if (window.obj969_onTap_runningActionsCount == 0) {
	obj969_onTap_actionGroup2();
}
}




































};
obj969_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj969_onTap_activeActionGroupIndex = -1;
		$("#obj969").trigger("obj969_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 969) {
				console.warn("de-queueing event obj969." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj969").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj969_onTap_activeActionGroupIndex = 2;
	


//	action: show 
//	selector: #obj1920
(function(){
	window.obj969_onTap_runningActionsCount = obj969_onTap_runningActionsCount + 1;


	var selector = "#obj1920";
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
	
		var animationType = "fadeIn";
		var animationDurationMs = 0;
		var animationIterationCount = "1";
	
		if ($(element).css("display") == "block" || animationType == "" || animationDurationMs == 0) {
			setTimeout(function() {
				$(element).css("display", "block");
				if (isLast) {
					window.obj969_onTap_runningActionsCount = window.obj969_onTap_runningActionsCount - 1;

if (window.obj969_onTap_runningActionsCount < 0) {
	window.obj969_onTap_runningActionsCount = 0;
} else if (window.obj969_onTap_runningActionsCount == 0) {
	obj969_onTap_actionGroup3();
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
				window.obj969_onTap_runningActionsCount = window.obj969_onTap_runningActionsCount - 1;

if (window.obj969_onTap_runningActionsCount < 0) {
	window.obj969_onTap_runningActionsCount = 0;
} else if (window.obj969_onTap_runningActionsCount == 0) {
	obj969_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj969_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj969_onTap_activeActionGroupIndex = -1;
		$("#obj969").trigger("obj969_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 969) {
				console.warn("de-queueing event obj969." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj969").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj969_onTap_activeActionGroupIndex = 3;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		



































































































































































































/*
 *
 *   obj989: Event Touch Down
 *
 */

$("#obj989").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj989_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj989_onTap is still running");
	return;
}
var obj989_onTap_runningActionsCount = 0;
var obj989_onTap_loopCount = 0;
obj989_onTap_actionGroup0();
});





































/*
 *
 *   obj960: Event Touch Down
 *
 */

$("#obj960").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj960_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj960_onTap is still running");
	return;
}
var obj960_onTap_runningActionsCount = 0;
var obj960_onTap_loopCount = 0;
obj960_onTap_actionGroup0();
});


















/*
 *
 *   obj969: Event Touch Down
 *
 */

$("#obj969").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj969_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj969_onTap is still running");
	return;
}
var obj969_onTap_runningActionsCount = 0;
var obj969_onTap_loopCount = 0;
obj969_onTap_actionGroup0();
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
	
$("#obj2953").trigger('SCEventShow');
$("#obj1178").trigger('SCEventShow');
$("#obj1181").trigger('SCEventShow');
$("#obj1916").trigger('SCEventShow');
$("#obj1918").trigger('SCEventShow');
$("#obj1920").trigger('SCEventShow');
$("#obj1187").trigger('SCEventShow');
$("#obj1190").trigger('SCEventShow');
$("#obj944").trigger('SCEventShow');
$("#obj989").trigger('SCEventShow');
$("#obj957").trigger('SCEventShow');
$("#obj960").trigger('SCEventShow');
$("#obj951").trigger('SCEventShow');
	

});