function getDictionary() {
  return Promise.resolve({
    name: "Rover Telemetry",
    key: "rover",
    measurements: [
      {
        key: "battery",
        name: "Battery Level",
        values: [
          {
            key: "value",
            name: "Value",
            format: "float",
            units: "%",
            min: 0,
            max: 100,
            hints: { range: 1 },
          },
          {
            key: "utc",
            source: "timestamp",
            name: "Timestamp",
            format: "utc",
            hints: { domain: 1 },
          },
        ],
      },
      {
        key: "signal",
        name: "Signal Strength",
        values: [
          {
            key: "value",
            name: "Value",
            format: "float",
            units: "dBm",
            min: -100,
            max: 0,
            hints: { range: 1 },
          },
          {
            key: "utc",
            source: "timestamp",
            name: "Timestamp",
            format: "utc",
            hints: { domain: 1 },
          },
        ],
      },
    ],
  });
}

function DictionaryPlugin() {
  return function install(openmct) {
    openmct.objects.addRoot({
      namespace: "rover",
      key: "spacecraft",
    });

    openmct.objects.addProvider("rover", {
      get: function (identifier) {
        return getDictionary().then(function (dictionary) {
          if (identifier.key === "spacecraft") {
            var composition = dictionary.measurements.map(function (m) {
              return {
                namespace: "rover",
                key: m.key,
              };
            });

            return {
              identifier: identifier,
              name: dictionary.name,
              type: "folder",
              location: "ROOT",
              composition: composition,
            };
          } else {
            var measurement = dictionary.measurements.filter(function (m) {
              return m.key === identifier.key;
            })[0];
            return {
              identifier: identifier,
              name: measurement.name,
              type: "example.telemetry",
              telemetry: {
                values: measurement.values,
              },
              location: "rover:spacecraft",
            };
          }
        });
      },
    });
  };
}
