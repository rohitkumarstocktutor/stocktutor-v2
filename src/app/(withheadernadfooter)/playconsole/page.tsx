"use client";
import React, { useEffect } from 'react';

const OpenLinkedInDirectly: React.FC = () => {
    useEffect(() => {
        const openLinkedIn = () => {
            const linkedInAppUrl = "linkedin://profile/123456";  // Replace with the specific LinkedIn profile or entity ID
            const playStoreUrl = "https://play.google.com/store/apps/details?id=com.linkedin.android";

            // Create an invisible iframe to open the LinkedIn app directly
            const iframe = document.createElement("iframe");
            iframe.style.display = "none";
            iframe.src = linkedInAppUrl;

            // Append iframe to the document
            document.body.appendChild(iframe);

            // Set timeout to check if LinkedIn opened
            setTimeout(() => {
                // Remove iframe after timeout
                document.body.removeChild(iframe);
                // Redirect to Play Store if LinkedIn did not open
                window.location.href = playStoreUrl;
            }, 2000);
        };

        openLinkedIn();
    }, []);

    return (
        <div>
            <h1>Redirecting to LinkedIn...</h1>
            <p>If the LinkedIn app is not installed, you will be redirected to the Play Store to download it.</p>
        </div>
    );
};

export default OpenLinkedInDirectly;
