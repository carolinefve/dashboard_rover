import asyncio
import websockets
import socket
import json
import time
from threading import Thread

# config
UDP_IP = "0.0.0.0"
UDP_PORT = 6000      # listening for Rover
WS_PORT = 8081       # speaking to Open MCT

latest_data = {}

# listens for UDP packets from the Rover
def udp_listener():
    sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    sock.bind((UDP_IP, UDP_PORT))
    print(f"UDP Listener active on port {UDP_PORT}")
    
    global latest_data
    
    while True:
        try:
            data, addr = sock.recvfrom(1024)
            message = json.loads(data.decode())
            
            # open MCT needs a timestamp to plot data on the graph
            if "timestamp" not in message:
                message["timestamp"] = int(time.time() * 1000)
            
            latest_data = message
            print(f"Received from Rover: {message}")
            
        except Exception as e:
            print(f"Error: {e}")

# sends data to the Dashboard
async def webSocket_handler(websocket):
    print("Open MCT Dashboard Connected!")
    try:
        while True:
            if latest_data:
                # send the dictionary as a JSON string
                await websocket.send(json.dumps(latest_data))
            
            # send updates 10 times a second 
            await asyncio.sleep(0.1) 
            
    except websockets.exceptions.ConnectionClosed:
        print("Dashboard Disconnected")

async def main():
    print(f"Bridge Server starting on ://localhost:{WS_PORT}")
    async with websockets.serve(webSocket_handler, "localhost", WS_PORT):
        await asyncio.Future()  

if __name__ == "__main__":
    # start the UDP listener in a background thread
    t = Thread(target=udp_listener, daemon=True)
    t.start()
    
    # start the websocket server in the main thread
    asyncio.run(main())