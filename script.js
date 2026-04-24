function updateClock() {
    const now = new Date();
    
    // Get date components
    const day = now.getDate();
    const month = now.toLocaleString('en-US', { month: 'long' });
    const year = now.getFullYear();
    const dayName = now.toLocaleString('en-US', { weekday: 'long' });
    
    // Get time components
    let hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    
    // Format date
    const dateString = `${dayName}, ${month} ${day}, ${year}`;
    
    // Format time with leading zeros
    const formattedHours = hours.toString().padStart(2, '0');
    const formattedMinutes = minutes.toString().padStart(2, '0');
    const formattedSeconds = seconds.toString().padStart(2, '0');
    
    // Determine AM/PM
    const amPm = hours >= 12 ? 'PM' : 'AM';
    
    // Convert to 12-hour format for display
    hours = hours % 12;
    hours = hours ? hours : 12; // 0 should be 12
    const displayHours = hours.toString().padStart(2, '0');
    
    // Update DOM elements
    document.getElementById('dateDisplay').textContent = dateString;
    document.getElementById('timeDisplay').textContent = `${displayHours}:${formattedMinutes}`;
    document.getElementById('secondsDisplay').textContent = formattedSeconds;
    document.getElementById('amPm').textContent = amPm;
}

// Update clock immediately
updateClock();

// Update clock every second
setInterval(updateClock, 1000);

