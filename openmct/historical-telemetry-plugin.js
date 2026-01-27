function HistoricalTelemetryPlugin() {
  return function install(openmct) {
    var provider = {
      supportsRequest: function (domainObject) {
        return domainObject.type === "example.telemetry";
      },
      request: function (domainObject, options) {
        return Promise.resolve([]);
      },
    };

    openmct.telemetry.addProvider(provider);
  };
}
