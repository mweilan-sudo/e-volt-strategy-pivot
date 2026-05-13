(function () {
  "use strict";

  function locateApi(win) {
    var current = win;
    var attempts = 0;

    while (current && attempts < 7) {
      try {
        if (current.API) {
          return current.API;
        }
      } catch (error) {
        return null;
      }

      if (current.parent && current.parent !== current) {
        current = current.parent;
      } else {
        break;
      }

      attempts += 1;
    }

    try {
      if (win.opener && win.opener.API) {
        return win.opener.API;
      }
    } catch (error) {
      return null;
    }

    return null;
  }

  var api = null;
  var initialized = false;
  var finished = false;

  function ensureApi() {
    if (!api) {
      api = locateApi(window);
    }

    return api;
  }

  function setValue(element, value) {
    var scormApi = ensureApi();

    if (!initialized || !scormApi) {
      return false;
    }

    try {
      scormApi.LMSSetValue(element, value);
      return true;
    } catch (error) {
      return false;
    }
  }

  window.ScormDriver = {
    init: function () {
      var scormApi = ensureApi();

      if (!scormApi || initialized) {
        return !!initialized;
      }

      try {
        var result = scormApi.LMSInitialize("");
        initialized = result === "true" || result === true;
      } catch (error) {
        initialized = false;
      }

      if (initialized) {
        setValue("cmi.core.lesson_status", "incomplete");
        this.commit();
      }

      return initialized;
    },

    getValue: function (element) {
      var scormApi = ensureApi();

      if (!initialized || !scormApi) {
        return "";
      }

      try {
        return scormApi.LMSGetValue(element) || "";
      } catch (error) {
        return "";
      }
    },

    setValue: setValue,

    setLocation: function (location) {
      setValue("cmi.core.lesson_location", location);
    },

    saveProgress: function (state) {
      setValue("cmi.suspend_data", state);
      this.commit();
    },

    setScore: function (rawScore) {
      var score = String(rawScore);
      setValue("cmi.core.score.min", "0");
      setValue("cmi.core.score.max", "100");
      setValue("cmi.core.score.raw", score);
    },

    complete: function (score) {
      if (!initialized) {
        return;
      }

      this.setScore(score);
      setValue("cmi.core.lesson_status", "completed");
      setValue("cmi.core.exit", "suspend");
      this.commit();
    },

    commit: function () {
      var scormApi = ensureApi();

      if (!initialized || !scormApi) {
        return false;
      }

      try {
        scormApi.LMSCommit("");
        return true;
      } catch (error) {
        return false;
      }
    },

    finish: function () {
      var scormApi = ensureApi();

      if (!initialized || !scormApi || finished) {
        return false;
      }

      try {
        scormApi.LMSFinish("");
        finished = true;
        return true;
      } catch (error) {
        return false;
      }
    },
  };

  window.addEventListener("beforeunload", function () {
    window.ScormDriver.finish();
  });
})();
