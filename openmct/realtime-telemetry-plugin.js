function RealtimeTelemetryPlugin() {
  return function (openmct) {
    var socket = new WebSocket("ws://localhost:8081");
    var listeners = {};

    socket.onmessage = function (event) {
      var point = JSON.parse(event.data);

      Object.keys(point).forEach(function (key) {
        if (listeners[key]) {
          listeners[key].forEach(function (listener) {
            listener({
              id: key,
              value: point[key],
              timestamp: point.timestamp,
            });
          });
        }
      });
    };

    var provider = {
      supportsSubscribe: function (domainObject) {
        return domainObject.type === "example.telemetry";
      },
      subscribe: function (domainObject, callback) {
        var listener = function (point) {
          callback(point);
        };

        var key = domainObject.identifier.key;

        if (!listeners[key]) {
          listeners[key] = [];
        }
        listeners[key].push(listener);

        return function unsubscribe() {
          listeners[key] = listeners[key].filter(function (l) {
            return l !== listener;
          });
        };
      },
    };

    openmct.telemetry.addProvider(provider);
  };
}
