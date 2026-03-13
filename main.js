$(document).ready(function() {
    //contents of data.json//
    $.getJSON("data.json", function(data) {
        // Iterate through the top spots
        $.each(data, function(index, spot) { 
            // FIX 1: Corrected the template literal syntax from 1{...} to ${...}
            // FIX 2: Added the latitude and longitude parameters to the URL string
            const lat = spot.location[0];
            const lon = spot.location[1];
            const mapUrl = `https://www.google.com/maps?q=${lat},${lon}`;
            //table row (tr) and data cells (td)
           const row = `
    <tr>
        <td><strong>${spot.name}</strong></td>
        <td>${spot.description}</td>
        <td>
            <a href="${mapUrl}" class="btn btn-primary" target="_blank">
                Open in Google Maps
            </a>
        </td>
    </tr>
`; 
            //row to table body
            $('table tbody').append(row);
        });
    });
});