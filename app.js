diff --git a/app.js b/app.js
index 969ef7e15cef953012105106eeec2c64084583cf..7aeb7a9e0819cc0eaab4fee2ca1815500e6eb243 100644
--- a/app.js
+++ b/app.js
@@ -76,55 +76,67 @@ async function loadScamStats() {
     const totalScamsEl = document.getElementById('total_scams');
     const blockedEl = document.getElementById('blocked_numbers');
     const savedEl = document.getElementById('saved_amount');
     
     if (totalScamsEl) totalScamsEl.textContent = totalScams || 0;
     if (blockedEl) blockedEl.textContent = blocked;
     if (savedEl) savedEl.textContent = '₹' + (blocked * 15000).toLocaleString();
   } catch (error) {
     console.log('Could not load scam stats');
   }
 }
 
 // Wait for DOM to load before loading stats
 document.addEventListener('DOMContentLoaded', () => {
   loadScamStats();
   const firstInput = document.querySelector('#water input');
   if (firstInput) firstInput.focus();
 });
 
 // Tab switching with smooth animations
 document.querySelectorAll('.tab').forEach(tab => {
   tab.addEventListener('click', () => {
     const tabName = tab.dataset.tab;
     
     // Update active states
-    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
-    document.querySelectorAll('.form-section').forEach(s => s.classList.remove('active'));
+    document.querySelectorAll('.tab').forEach(t => {
+      t.classList.remove('active');
+      t.setAttribute('aria-selected', 'false');
+      t.setAttribute('tabindex', '-1');
+    });
+    document.querySelectorAll('.form-section').forEach(s => {
+      s.classList.remove('active');
+      s.setAttribute('aria-hidden', 'true');
+    });
     tab.classList.add('active');
+    tab.setAttribute('aria-selected', 'true');
+    tab.setAttribute('tabindex', '0');
     const section = document.getElementById(tabName);
-    if (section) section.classList.add('active');
+    if (section) {
+      section.classList.add('active');
+      section.setAttribute('aria-hidden', 'false');
+    }
     
     // Update output
     const output = document.getElementById('output');
     if (output) {
       output.textContent = `Selected: ${tabName.toUpperCase()} tab\nReady to receive reports...`;
       output.className = 'output';
     }
   });
 });
 
 // Generic submit helper with enhanced UX
 async function submitReport(tableName, data, buttonElement) {
   const output = document.getElementById('output');
   const submitBtn = buttonElement;
   
   if (!output || !submitBtn) return;
   
   output.textContent = 'Submitting your report...';
   output.className = 'output loading';
   submitBtn.disabled = true;
   const originalText = submitBtn.textContent;
   submitBtn.textContent = 'Submitting...';
 
   try {
     const { data: result, error } = await supabaseClient
@@ -136,64 +148,64 @@ async function submitReport(tableName, data, buttonElement) {
     if (error) throw error;
 
     output.textContent = `✅ Success! Your ${tableName.replace('_', ' ')} report has been submitted.\n\nID: ${result.id}\nTime: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}\n\nThank you for helping your community!`;
     output.className = 'output success';
     
     // Clear form
     document.querySelectorAll('input, textarea, select').forEach(input => {
       if (input.tagName === 'SELECT') {
         input.selectedIndex = 0;
       } else if (input.type !== 'button' && input.type !== 'submit') {
         input.value = '';
       }
     });
     
   } catch (error) {
     output.textContent = `❌ Error: ${error.message}\n\nPlease check your connection and try again.`;
     output.className = 'output error';
   } finally {
     submitBtn.disabled = false;
     submitBtn.textContent = originalText;
   }
 }
 
 // ==================== WATER SECTION ====================
 
-function submitWater() {
+function submitWater(buttonEl) {
   const area = document.getElementById('water_area').value.trim();
   const status = document.getElementById('water_status').value;
   
   if (!area || !status) {
     showMessage('Please fill all fields', 'error');
     return;
   }
 
   submitReport('water_reports', {
     area,
     status,
     reported_at: new Date().toISOString()
-  }, event.target);
+  }, buttonEl);
 }
 
 function viewWaterMap() {
   const area = document.getElementById('water_area').value.trim() || 'Delhi';
   
   const mapsUrl = `https://www.google.com/maps/search/water+supply+${encodeURIComponent(area)},Delhi`;
   
   window.open(mapsUrl, '_blank');
   showMessage('🗺️ Opening water supply map in new tab...', 'success');
 }
 
 async function checkWaterStatus() {
   const area = document.getElementById('water_area').value.trim();
   if (!area) {
     showMessage('Please enter an area first', 'error');
     return;
   }
   
   const output = document.getElementById('output');
   if (!output) return;
   
   output.className = 'output loading';
   output.textContent = 'Checking water status...';
   
   try {
@@ -209,66 +221,66 @@ async function checkWaterStatus() {
     if (!data || data.length === 0) {
       output.textContent = `No recent reports found for "${area}".\nBe the first to report!`;
       output.className = 'output';
       return;
     }
     
     const statusCounts = {};
     data.forEach(report => {
       statusCounts[report.status] = (statusCounts[report.status] || 0) + 1;
     });
     
     const statusText = Object.entries(statusCounts)
       .map(([status, count]) => `${status}: ${count} reports`)
       .join('\n');
     
     output.textContent = `Water Status in "${area}":\n\n${statusText}\n\nLast updated: ${new Date(data[0].reported_at).toLocaleString('en-IN')}`;
     output.className = 'output success';
   } catch (error) {
     output.textContent = `❌ Error: ${error.message}`;
     output.className = 'output error';
   }
 }
 
 // ==================== CIVIC SECTION ====================
 
-function submitCivic() {
+function submitCivic(buttonEl) {
   const area = document.getElementById('civic_area').value.trim();
   const category = document.getElementById('civic_category').value;
   const desc = document.getElementById('civic_desc').value.trim();
 
   if (!area || !category || !desc) {
     showMessage('Please fill all fields', 'error');
     return;
   }
 
   submitReport('civic_issues', {
     area,
     category,
     description: desc,
     reported_at: new Date().toISOString()
-  }, event.target);
+  }, buttonEl);
 }
 
 function viewCivicMap() {
   const area = document.getElementById('civic_area').value.trim() || 'Delhi';
   
   const mapsUrl = `https://www.google.com/maps/search/${encodeURIComponent(area)},Delhi`;
   
   window.open(mapsUrl, '_blank');
   showMessage('🗺️ Opening area map in new tab...', 'success');
 }
 
 async function viewAreaIssues() {
   const area = document.getElementById('civic_area').value.trim();
   if (!area) {
     showMessage('Please enter an area first', 'error');
     return;
   }
   
   const output = document.getElementById('output');
   if (!output) return;
   
   output.className = 'output loading';
   output.textContent = 'Loading area issues...';
   
   try {
@@ -279,64 +291,64 @@ async function viewAreaIssues() {
       .order('reported_at', { ascending: false })
       .limit(10);
     
     if (error) throw error;
     
     if (!data || data.length === 0) {
       output.textContent = `No issues reported in "${area}". Great news! 🎉`;
       output.className = 'output success';
       return;
     }
     
     const issuesList = data.map((issue, i) => 
       `${i+1}. ${issue.category}\n   ${issue.description}\n   Reported: ${new Date(issue.reported_at).toLocaleDateString('en-IN')}`
     ).join('\n\n');
     
     output.textContent = `Civic Issues in "${area}" (${data.length} found):\n\n${issuesList}`;
     output.className = 'output success';
   } catch (error) {
     output.textContent = `❌ Error: ${error.message}`;
     output.className = 'output error';
   }
 }
 
 // ==================== TRAFFIC SECTION ====================
 
-function submitTraffic() {
+function submitTraffic(buttonEl) {
   const area = document.getElementById('traffic_area').value.trim();
   const issue = document.getElementById('traffic_issue').value;
 
   if (!area || !issue) {
     showMessage('Please fill all fields', 'error');
     return;
   }
 
   submitReport('traffic_reports', {
     area,
     issue_type: issue,
     reported_at: new Date().toISOString()
-  }, event.target);
+  }, buttonEl);
 }
 
 function viewLiveTraffic() {
   const area = document.getElementById('traffic_area').value.trim() || 'Connaught Place, Delhi';
   
   const mapsUrl = `https://www.google.com/maps/search/${encodeURIComponent(area)}/@28.6139,77.2090,14z/data=!5m1!1e1`;
   
   window.open(mapsUrl, '_blank');
   showMessage('🚦 Opening live traffic map in new tab...', 'success');
 }
 
 async function getTrafficReport() {
   const area = document.getElementById('traffic_area').value.trim();
   if (!area) {
     showMessage('Please enter an area/road name first', 'error');
     return;
   }
   
   const output = document.getElementById('output');
   if (!output) return;
   
   output.className = 'output loading';
   output.textContent = 'Fetching traffic reports...';
   
   try {
@@ -348,58 +360,70 @@ async function getTrafficReport() {
       .limit(10);
     
     if (error) throw error;
     
     if (!data || data.length === 0) {
       output.textContent = `No recent traffic reports for "${area}".\nBe the first to report current conditions!`;
       output.className = 'output';
       return;
     }
     
     const recentReports = data.slice(0, 5).map((report, i) => {
       const timeAgo = getTimeAgo(new Date(report.reported_at));
       return `${i+1}. ${report.issue_type} - ${timeAgo}`;
     }).join('\n');
     
     output.textContent = `Traffic Reports for "${area}":\n\n${recentReports}\n\n💡 Tip: Check live map for real-time traffic colors`;
     output.className = 'output success';
   } catch (error) {
     output.textContent = `❌ Error: ${error.message}`;
     output.className = 'output error';
   }
 }
 
 // ==================== SCAM SECTION ====================
 
-function showScamTab(tab) {
-  const clickedButton = event.target;
-  document.querySelectorAll('.scam-tab').forEach(t => t.classList.remove('active'));
-  document.querySelectorAll('.scam-section').forEach(s => s.style.display = 'none');
+function showScamTab(tab, buttonEl) {
+  const clickedButton = buttonEl;
+  document.querySelectorAll('.scam-tab').forEach(t => {
+    t.classList.remove('active');
+    t.setAttribute('aria-selected', 'false');
+    t.setAttribute('tabindex', '-1');
+  });
+  document.querySelectorAll('.scam-section').forEach(s => {
+    s.style.display = 'none';
+    s.setAttribute('aria-hidden', 'true');
+  });
   
   clickedButton.classList.add('active');
+  clickedButton.setAttribute('aria-selected', 'true');
+  clickedButton.setAttribute('tabindex', '0');
   const section = document.getElementById('scam_' + tab);
-  if (section) section.style.display = 'block';
+  if (section) {
+    section.style.display = 'block';
+    section.setAttribute('aria-hidden', 'false');
+  }
 }
 
 async function checkPhoneNumber() {
   const phone = document.getElementById('check_phone').value.trim();
   
   if (!phone || phone.length !== 10 || !/^\d+$/.test(phone)) {
     showMessage('Please enter a valid 10-digit phone number', 'error');
     return;
   }
   
   const resultDiv = document.getElementById('phone_result');
   const iconDiv = document.getElementById('result_icon');
   const statusDiv = document.getElementById('result_status');
   const detailsDiv = document.getElementById('result_details');
   const reportsDiv = document.getElementById('result_reports');
   
   if (!resultDiv || !iconDiv || !statusDiv || !detailsDiv || !reportsDiv) return;
   
   resultDiv.style.display = 'none';
   showMessage('🔍 Checking phone number in our database...', 'loading');
   
   try {
     const { data, error } = await supabaseClient
       .from('scam_reports')
       .select('*')
@@ -410,73 +434,73 @@ async function checkPhoneNumber() {
     resultDiv.style.display = 'block';
     
     if (!data || data.length === 0) {
       iconDiv.textContent = '✅';
       statusDiv.innerHTML = '<span style="color: #10b981;">Safe Number</span>';
       detailsDiv.textContent = 'No scam reports found for this number in our database.';
       reportsDiv.textContent = 'This number appears to be safe. However, always be cautious with unknown callers.';
     } else {
       const reportCount = data.length;
       const scamTypes = [...new Set(data.map(r => r.scam_type))].join(', ');
       const latestReport = data[data.length - 1];
       
       iconDiv.textContent = '🚨';
       statusDiv.innerHTML = '<span style="color: #ef4444;">DANGER - Known Scammer</span>';
       detailsDiv.innerHTML = `This number has been reported <strong>${reportCount} time(s)</strong> for scam activities.<br><br>Reported scam types: ${scamTypes}`;
       reportsDiv.innerHTML = `<strong>Latest report:</strong><br>${latestReport.description.substring(0, 150)}...<br><br><strong>⚠️ DO NOT share OTP, card details, or send money to this number!</strong>`;
     }
     
     const output = document.getElementById('output');
     if (output) output.textContent = '';
   } catch (error) {
     showMessage(`❌ Error: ${error.message}`, 'error');
   }
 }
 
-function submitScam() {
+function submitScam(buttonEl) {
   const phone = document.getElementById('scam_phone').value.trim();
   const area = document.getElementById('scam_area').value.trim();
   const scamType = document.getElementById('scam_type').value;
   const desc = document.getElementById('scam_desc').value.trim();
 
   if (!phone || !area || !scamType || !desc) {
     showMessage('Please fill all fields', 'error');
     return;
   }
   
   if (phone.length !== 10 || !/^\d+$/.test(phone)) {
     showMessage('Please enter a valid 10-digit phone number', 'error');
     return;
   }
 
   submitReport('scam_reports', {
     phone_number: phone,
     area,
     scam_type: scamType,
     description: desc,
     reported_at: new Date().toISOString()
-  }, event.target);
+  }, buttonEl);
   
   // Reload stats after submission
   setTimeout(() => loadScamStats(), 1000);
 }
 
 // ==================== CLINICS SECTION ====================
 
 async function loadClinics() {
   const area = document.getElementById('clinic_area').value.trim();
   const specialty = document.getElementById('clinic_specialty').value;
   const output = document.getElementById('output');
 
   if (!area) {
     showMessage('Please enter your area', 'error');
     return;
   }
 
   if (!output) return;
 
   output.textContent = '🔍 Searching for clinics nearby...';
   output.className = 'output loading';
 
   if (clinicsChannel) {
     supabaseClient.removeChannel(clinicsChannel);
   }
@@ -530,26 +554,26 @@ function getDirections() {
   }
   
   const specialty = document.getElementById('clinic_specialty').value || 'hospital';
   const mapsUrl = `https://www.google.com/maps/search/${encodeURIComponent(specialty + ' near ' + area + ', Delhi')}`;
   
   window.open(mapsUrl, '_blank');
   showMessage('🧭 Opening Google Maps directions in new tab...', 'success');
 }
 
 // ==================== UTILITY FUNCTIONS ====================
 
 function showMessage(message, type = 'error') {
   const output = document.getElementById('output');
   if (!output) return;
   output.textContent = message;
   output.className = 'output ' + type;
 }
 
 function getTimeAgo(date) {
   const seconds = Math.floor((new Date() - date) / 1000);
   
   if (seconds < 60) return 'Just now';
   if (seconds < 3600) return Math.floor(seconds / 60) + ' minutes ago';
   if (seconds < 86400) return Math.floor(seconds / 3600) + ' hours ago';
   return Math.floor(seconds / 86400) + ' days ago';
-}
\ No newline at end of file
+}
