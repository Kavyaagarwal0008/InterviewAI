import dotenv from "dotenv"
dotenv.config()
import axios from "axios"
const BASE_URL = "https://www.googleapis.com/youtube/v3/search"




// const searchVideo = async(topic) => {
//     try {
//         let query = `${topic} for ${role} tutorial`
//         let { data } = await axios.get(BASE_URL, {
//             params: {
//                 key: process.env.YOUTUBE_API_KEY,
//                 part: "snippet",
//                 q: query,
//                 maxResults: 1,
//                 type: "video",
//             },
//         })

//         if (data.items.length > 0) {
//             const video = data.items[0];

//             if (
//                 video.snippet.channelTitle
//                 .toLowerCase()
//                 .includes("chai aur code")
//             ) {
//                 return {
//                     title: video.snippet.title,
//                     channel: video.snippet.channelTitle,
//                     url: `https://www.youtube.com/watch?v=${video.id.videoId}`,
//                 };
//             }
//         }


//         query = `${topic} tutorial`;

//         ({ data } = await axios.get(BASE_URL, {
//             params: {
//                 key: process.env.YOUTUBE_API_KEY,
//                 part: "snippet",
//                 q: query,
//                 maxResults: 1,
//                 type: "video",
//             },
//         }))

//         if (data.items.length > 0) {
//             const video = data.items[0];

//             return {
//                 title: video.snippet.title,
//                 channel: video.snippet.channelTitle,
//                 url: `https://www.youtube.com/watch?v=${video.id.videoId}`,
//             };
//         }

//         return null

//     } catch (error) {


//         console.log(error)
//         return null;

//     }
// }

// export default searchVideo

const searchVideo = async(role, topic) => {
    try {
        const query = `${topic} for ${role} tutorial`;

        const { data } = await axios.get(BASE_URL, {
            params: {
                key: process.env.YOUTUBE_API_KEY,
                part: "snippet",
                q: query,
                maxResults: 1,
                type: "video",
                videoEmbeddable: true,
            },
        });

        if (data.items.length === 0) {
            return null;
        }

        const video = data.items[0];

        return {
            title: video.snippet.title,
            channel: video.snippet.channelTitle,
            url: `https://www.youtube.com/watch?v=${video.id.videoId}`,
        };

    } catch (error) {
        console.log("YouTube API Error:", error.message);
        return null;
    }
};

export default searchVideo;