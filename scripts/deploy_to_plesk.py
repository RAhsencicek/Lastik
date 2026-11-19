import base64
import subprocess
import time
import sys

zip_path = "/Users/mac/Lastik/lastikpoint_web_deploy.zip"
with open(zip_path, "rb") as f:
    data = f.read()

b64_data = base64.b64encode(data).decode("ascii")
print(f"Total zip size: {len(data)} bytes, base64 length: {len(b64_data)} chars")

def run_js(js):
    escaped_js = js.replace("\\", "\\\\").replace('"', '\\"')
    apple_script = f'''
    tell application "Google Chrome"
        repeat with w in windows
            repeat with t in tabs of w
                if URL of t contains "file-manager/list/domainId/7099" then
                    tell t
                        return execute javascript "{escaped_js}"
                    end tell
                end if
            end repeat
        end repeat
        return "Tab not found"
    end tell
    '''
    res = subprocess.run(["osascript", "-e", apple_script], capture_output=True, text=True)
    return res.stdout.strip()

# Check tab connectivity
check = run_js("document.title")
print("Target tab title:", check)
if "Dosya Yöneticisi" not in check and "Plesk" not in check:
    print("Error: Plesk tab not found!")
    sys.exit(1)

# Initialize chunks in browser memory
run_js("window.__deploy_chunks = []; 'initialized'")
print("Initialized window.__deploy_chunks in Chrome")

chunk_size = 200000
total_chunks = (len(b64_data) + chunk_size - 1) // chunk_size
for i in range(total_chunks):
    chunk = b64_data[i * chunk_size : (i + 1) * chunk_size]
    res = run_js(f"window.__deploy_chunks.push('{chunk}'); window.__deploy_chunks.length;")
    if (i + 1) % 10 == 0 or i == total_chunks - 1:
        print(f"Uploaded chunk {i+1}/{total_chunks} (array length: {res})")

# Assemble and dispatch to file-upload-input
assemble_js = """
(function(){
    var b64 = window.__deploy_chunks.join('');
    var bin = atob(b64);
    var len = bin.length;
    var bytes = new Uint8Array(len);
    for (var i = 0; i < len; i++) {
        bytes[i] = bin.charCodeAt(i);
    }
    var file = new File([bytes], 'lastik_yayina_hazir.zip', { type: 'application/zip' });
    var dt = new DataTransfer();
    dt.items.add(file);
    var input = document.getElementById('file-upload-input');
    if (!input) return 'file-upload-input not found';
    input.files = dt.files;
    input.dispatchEvent(new Event('change', { bubbles: true }));
    return 'Dispatched ' + file.name + ' with ' + bytes.length + ' bytes!';
})()
"""

final_res = run_js(assemble_js)
print("Assemble & dispatch result:", final_res)
