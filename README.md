# 🚀 UCL Mars Rover Dashboard

## Installation

### Prerequisites

- Node.js
- Python 3

### Install Dependencies

- root directory `pip install websockets flask opencv-python`
- openmct folder `npm install openmct express`

### Run Dashboard

Open 4 separate terminal windows

1. Telemetry Bridge: It listens for the Rover and talks to the Dashboard.

`python telemetry_bridge.py`

2. Video Server: This captures your webcam and serves it as a live stream.

`python video_server.py`

3. Fake Rover: This simulates the physical rover sending data packets.

`python fake_rover.py`

4. Dashboard UI: This hosts the website itself.

`cd openmct-tutorial`

`npm start`

### Using the Dashboard

- Open your browser to `http://localhost:8080`
- Click on the button `+ Create`
- Click on the option `Flexible Layout`
- Click on 3 dots button
- Click on `Import from JSON`
- Add `dashboard.json` file

## System Architecture

| Component        | Port | Description                                   |
| ---------------- | ---- | --------------------------------------------- |
| Dashboard UI     | 8080 | Open MCT website                              |
| Telemetry Bridge | 8081 | WebSocket server that feeds data to the graph |
| UDP Listener     | 6000 | Receives raw packets from the Rover           |
| Video Stream     | 5000 | MJPEG stream from the camera                  |

### Current Features

- Battery levels
- Signal strength
- Live camera feeds

## File Structure

### Frontend

`openmct` folder - NASA Open MCT

- `index.html:` Loads the Open MCT library and installs your custom plugins.

- `server.js:` Server of the HTML and JS files to the browser.

- `dictionary-plugin.js:` Defines what measurements exist so Open MCT knows how to display them in the sidebar.

- `realtime-telemetry-plugin.js:` Connects to the Python WebSocket and pushes live data into the graphs.

- `historical-telemetry-plugin.js:` Returns empty history lists to prevent Open MCT from throwing errors.

### Backend

- `telemetry_bridge.py:` It listens for UDP packets and broadcasts them to the browser via WebSockets.

- `fake_rover.py:` A script that generates random numbers and sends them via UDP to simulate a moving rover to check battery and signal data in the dashboard.

- `video_server.py:` Uses OpenCV to grab webcam frames and Flask to stream them as an MJPEG feed to check video data in the dashboard.
