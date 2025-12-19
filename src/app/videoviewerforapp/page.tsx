'use client'
import React from "react";
import { useSearchParams } from "next/navigation";


function VimeoPlayerPage() {
    const searchParams = useSearchParams()
    const url = searchParams.get('url') ?? ""
    return (
        <VimeoPlayer
            url={url}
        />
    );
}

import Style from "./page.module.css";
import Script from "next/script";


function VimeoPlayer({ url }: { url: any }) {
    return (
        <div className={Style.vimeo_iframe_container}>
            <iframe
                style={{backgroundColor: '#000'}}
                className={Style.vimeo_iframe}
                src={url}
                frameBorder="0"
                allow="autoplay; fullscreen; picture-in-picture"
                title="test_video"
            ></iframe>
            <Script src="https://player.vimeo.com/api/player.js"></Script>
        </div>
    );
}

export default VimeoPlayerPage;