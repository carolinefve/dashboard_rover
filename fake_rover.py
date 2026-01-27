import socket
import json
import time
import random

# config
TARGET_IP = "127.0.0.1" 
TARGET_PORT = 6000

print("Fake Rover Started...")

sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)

while True:
    packet = {
        "battery": random.randint(90, 100),
        "signal": random.randint(-80, -30),
        "timestamp": int(time.time() * 1000)
    }
    # send it via UDP 
    sock.sendto(json.dumps(packet).encode(), (TARGET_IP, TARGET_PORT))
    print(f"Sent: {packet}")
    
    time.sleep(1) # send every 1 second