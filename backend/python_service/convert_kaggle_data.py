import json
import csv
import os
import re

# File paths
exp_path = "/Users/krishnaverma/Desktop/Marg-Manthan/archive/EXP-TRAINS.json"
pass_path = "/Users/krishnaverma/Desktop/Marg-Manthan/archive/PASS-TRAINS.json"
sf_path = "/Users/krishnaverma/Desktop/Marg-Manthan/archive/SF-TRAINS.json"
output_csv = "/Users/krishnaverma/Desktop/Marg-Manthan/backend/data/Train_details_clean.csv"
output_running_days = "/Users/krishnaverma/Desktop/Marg-Manthan/backend/data/running_days.json"

files = [exp_path, pass_path, sf_path]
running_days_dict = {}

def parse_time_field(val, backup_val):
    val_str = str(val).strip()
    if val_str in ["Source", "Destination", "source", "destination"]:
        val_str = str(backup_val).strip()
    # Format to HH:MM:00
    parts = val_str.split(':')
    if len(parts) == 2:
        return f"{parts[0].zfill(2)}:{parts[1].zfill(2)}:00"
    elif len(parts) == 3:
        return f"{parts[0].zfill(2)}:{parts[1].zfill(2)}:{parts[2].zfill(2)}"
    return "00:00:00"

def parse_distance_field(val):
    val_str = str(val).lower()
    nums = re.findall(r'\d+', val_str)
    if nums:
        return int(nums[0])
    return 0

print("Starting Kaggle data conversion...")

total_trains = 0
total_stops = 0
rows = []

for path in files:
    if not os.path.exists(path):
        print(f"Warning: File not found at {path}")
        continue
        
    print(f"Reading file: {os.path.basename(path)}")
    with open(path, 'r') as f:
        data = json.load(f)
        
        for train in data:
            total_trains += 1
            train_no = int(train["trainNumber"])
            train_name = train["trainName"].strip()
            running_days_dict[str(train_no)] = train.get("runningDays", {})
            route_stops = train["trainRoute"]
            
            if not route_stops:
                continue
                
            # Extract source and destination details from the boundary stops
            first_stop = route_stops[0]
            last_stop = route_stops[-1]
            
            src_parts = first_stop["stationName"].split(" - ")
            src_code = src_parts[1].strip() if len(src_parts) == 2 else "UNKNOWN"
            src_name = src_parts[0].strip() if len(src_parts) == 2 else "UNKNOWN"
            
            dest_parts = last_stop["stationName"].split(" - ")
            dest_code = dest_parts[1].strip() if len(dest_parts) == 2 else "UNKNOWN"
            dest_name = dest_parts[0].strip() if len(dest_parts) == 2 else "UNKNOWN"
            
            for stop in route_stops:
                total_stops += 1
                seq = int(stop["sno"])
                day = int(stop.get("day", 1))
                
                station_full = stop["stationName"]
                parts = station_full.split(" - ")
                st_name = parts[0].strip() if len(parts) == 2 else station_full.strip()
                st_code = parts[1].strip() if len(parts) == 2 else station_full.strip()
                
                raw_arr = stop["arrives"]
                raw_dep = stop["departs"]
                
                arr_time = parse_time_field(raw_arr, raw_dep)
                dep_time = parse_time_field(raw_dep, raw_arr)
                
                distance = parse_distance_field(stop["distance"])
                
                # Match the exact CSV header case:
                # 'Train No', 'Train Name', 'SEQ', 'Station Code', 'Station Name', 'Arrival time', 'Departure Time', 'Distance', 'Source Station', 'Source Station Name', 'Destination Station', 'Destination Station Name'
                rows.append({
                    'Train No': train_no,
                    'Train Name': train_name,
                    'SEQ': seq,
                    'Station Code': st_code,
                    'Station Name': st_name,
                    'Arrival time': arr_time,
                    'Departure Time': dep_time,
                    'Distance': distance,
                    'Source Station': src_code,
                    'Source Station Name': src_name,
                    'Destination Station': dest_code,
                    'Destination Station Name': dest_name,
                    'Day': day
                })

# Write to CSV
print(f"Writing {len(rows)} stop records to {output_csv}...")
headers = [
    'Train No', 'Train Name', 'SEQ', 'Station Code', 'Station Name', 
    'Arrival time', 'Departure Time', 'Distance', 'Source Station', 
    'Source Station Name', 'Destination Station', 'Destination Station Name', 'Day'
]

with open(output_csv, 'w', newline='', encoding='utf-8') as f:
    writer = csv.DictWriter(f, fieldnames=headers)
    writer.writeheader()
    writer.writerows(rows)

print(f"Writing running days index to {output_running_days}...")
with open(output_running_days, 'w', encoding='utf-8') as f:
    json.dump(running_days_dict, f, indent=2)

print("Kaggle data conversion completed successfully!")
print(f"Processed trains: {total_trains}, total stops: {total_stops}")
