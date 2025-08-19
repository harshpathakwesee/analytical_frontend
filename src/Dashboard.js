// import React, { useEffect, useState } from 'react';
// import axios from 'axios';

// function Dashboard() {
//   const [igData, setIgData] = useState(null);
//   const [ytData, setYtData] = useState(null);

//   useEffect(() => {
//     // Try fetching Instagram data
//     axios.get('http://localhost:5000/api/instagram/userdata', { withCredentials: true })
//       .then(res => setIgData(res.data))
//       .catch(() => {});
//     // Try YouTube
//     axios.get('http://localhost:5000/api/youtube/userdata', { withCredentials: true })
//       .then(res => setYtData(res.data))
//       .catch(() => {});
//   }, []);

//   return (
//     <div>
//       <h2>Analytics</h2>
//       {igData && (
//         <div>
//           <h3>Instagram</h3>
//           <pre>{JSON.stringify(igData, null, 2)}</pre>
//         </div>
//       )}
//       {ytData && (
//         <div>
//           <h3>YouTube</h3>
//           <pre>{JSON.stringify(ytData, null, 2)}</pre>
//         </div>
//       )}
//       {!igData && !ytData && <p>No analytics available. Please log in.</p>}
//     </div>
//   );
// }

// export default Dashboard;

import React, { useEffect, useState } from "react";
import axios from "axios";
import { Line, Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

function Dashboard() {
  const [igData, setIgData] = useState(null);
  const [ytData, setYtData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch Instagram data
        const igResponse = await axios.get(
          "http://localhost:5000/api/instagram/userdata",
          {
            withCredentials: true,
          }
        );
        setIgData(igResponse.data);
      } catch (error) {
        console.log("Instagram data not available");
      }

      try {
        // Fetch YouTube data
        const ytResponse = await axios.get(
          "http://localhost:5000/api/youtube/userdata",
          {
            withCredentials: true,
          }
        );
        setYtData(ytResponse.data);
      } catch (error) {
        console.log("YouTube data not available");
      }

      setLoading(false);
    };

    fetchData();
  }, []);

  const renderInstagramCharts = () => {
    if (!igData) return null;

    // Engagement rate by post
    const engagementData = {
      labels: igData.recentMedia
        .slice(0, 10)
        .map((_, index) => `Post ${index + 1}`),
      datasets: [
        {
          label: "Engagement Rate (%)",
          data: igData.recentMedia
            .slice(0, 10)
            .map((media) => media.engagementRate),
          borderColor: "rgb(225, 48, 108)",
          backgroundColor: "rgba(225, 48, 108, 0.2)",
        },
      ],
    };

const impressions = igData.accountInsights.find(i => i.name === 'impressions');
const reach = igData.accountInsights.find(i => i.name === 'reach');

const impressionValues = impressions && impressions.values ? impressions.values : [];
const reachValues = reach && reach.values ? reach.values : [];

const accountInsightsData = {
  labels: impressionValues.map(v => new Date(v.end_time).toLocaleDateString()),
  datasets: [
    {
      label: 'Impressions',
      data: impressionValues.map(v => v.value),
      borderColor: 'rgb(255, 99, 132)',
      backgroundColor: 'rgba(255, 99, 132, 0.2)',
    },
    {
      label: 'Reach',
      data: reachValues.map(v => v.value),
      borderColor: 'rgb(54, 162, 235)',
      backgroundColor: 'rgba(54, 162, 235, 0.2)',
    }
  ]
};

    return (
      <div className="charts-container">
        <div className="chart">
          <h3>Post Engagement Rates</h3>
          <Line data={engagementData} />
        </div>
        <div className="chart">
          <h3>Account Reach & Impressions</h3>
          <Line data={accountInsightsData} />
        </div>
      </div>
    );
  };

  const renderYouTubeCharts = () => {
    if (!ytData) return null;

    // Views by video
    const viewsData = {
      labels: ytData.recentVideos
        .slice(0, 10)
        .map((video) => video.snippet.title.substring(0, 20) + "..."),
      datasets: [
        {
          label: "Views",
          data: ytData.recentVideos
            .slice(0, 10)
            .map((video) => parseInt(video.statistics.viewCount)),
          backgroundColor: "rgba(255, 0, 0, 0.6)",
        },
      ],
    };

    // Engagement metrics
    const engagementData = {
      labels: ytData.recentVideos
        .slice(0, 5)
        .map((video) => video.snippet.title.substring(0, 15) + "..."),
      datasets: [
        {
          label: "Engagement Rate (%)",
          data: ytData.recentVideos
            .slice(0, 5)
            .map((video) => video.engagementRate),
          borderColor: "rgb(255, 0, 0)",
          backgroundColor: "rgba(255, 0, 0, 0.2)",
        },
      ],
    };

    return (
      <div className="charts-container">
        <div className="chart">
          <h3>Video Views</h3>
          <Bar data={viewsData} />
        </div>
        <div className="chart">
          <h3>Video Engagement Rates</h3>
          <Line data={engagementData} />
        </div>
      </div>
    );
  };

  if (loading) return <div>Loading analytics...</div>;

  return (
    <div className="dashboard">
      <h1>Social Media Analytics Dashboard</h1>

      <div className="tabs">
        <button
          onClick={() => setActiveTab("overview")}
          className={activeTab === "overview" ? "active" : ""}
        >
          Overview
        </button>
        <button
          onClick={() => setActiveTab("instagram")}
          className={activeTab === "instagram" ? "active" : ""}
        >
          Instagram
        </button>
        <button
          onClick={() => setActiveTab("youtube")}
          className={activeTab === "youtube" ? "active" : ""}
        >
          YouTube
        </button>
      </div>

      {activeTab === "overview" && (
        <div className="overview">
          <div className="platform-cards">
            {igData && (
              <div className="platform-card instagram">
                <h3>Instagram</h3>
                <div className="stats">
                  <div className="stat">
                    <span className="number">
                      {igData.profile.followers_count?.toLocaleString()}
                    </span>
                    <span className="label">Followers</span>
                  </div>
                  <div className="stat">
                    <span className="number">
                      {igData.analytics.averageEngagementRate}%
                    </span>
                    <span className="label">Avg Engagement</span>
                  </div>
                  <div className="stat">
                    <span className="number">{igData.profile.media_count}</span>
                    <span className="label">Posts</span>
                  </div>
                </div>
              </div>
            )}

            {ytData && (
              <div className="platform-card youtube">
                <h3>YouTube</h3>
                <div className="stats">
                  <div className="stat">
                    <span className="number">
                      {parseInt(
                        ytData.channel.statistics.subscriberCount
                      ).toLocaleString()}
                    </span>
                    <span className="label">Subscribers</span>
                  </div>
                  <div className="stat">
                    <span className="number">
                      {ytData.analytics.averageEngagementRate}%
                    </span>
                    <span className="label">Avg Engagement</span>
                  </div>
                  <div className="stat">
                    <span className="number">
                      {ytData.channel.statistics.videoCount}
                    </span>
                    <span className="label">Videos</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === "instagram" && (
        <div className="instagram-section">
          {igData ? (
            <>
              <h2>Instagram Analytics</h2>
              {renderInstagramCharts()}

              <div className="recent-posts">
                <h3>Recent Posts Performance</h3>
                <div className="posts-grid">
                  {igData.recentMedia.slice(0, 6).map((media, index) => (
                    <div key={media.id} className="post-card">
                      <img src={media.media_url} alt={`Post ${index + 1}`} />
                      <div className="post-stats">
                        <span>❤️ {media.like_count}</span>
                        <span>💬 {media.comments_count}</span>
                        <span>📈 {media.engagementRate}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <p>Instagram data not available. Please log in with Instagram.</p>
          )}
        </div>
      )}

      {activeTab === "youtube" && (
        <div className="youtube-section">
          {ytData ? (
            <>
              <h2>YouTube Analytics</h2>
              {renderYouTubeCharts()}

              <div className="recent-videos">
                <h3>Recent Videos Performance</h3>
                <div className="videos-list">
                  {ytData.recentVideos.slice(0, 10).map((video) => (
                    <div key={video.id} className="video-card">
                      <img
                        src={video.snippet.thumbnails.medium.url}
                        alt={video.snippet.title}
                      />
                      <div className="video-info">
                        <h4>{video.snippet.title}</h4>
                        <div className="video-stats">
                          <span>
                            👁️{" "}
                            {parseInt(
                              video.statistics.viewCount
                            ).toLocaleString()}
                          </span>
                          <span>
                            👍{" "}
                            {parseInt(
                              video.statistics.likeCount || 0
                            ).toLocaleString()}
                          </span>
                          <span>
                            💬{" "}
                            {parseInt(
                              video.statistics.commentCount || 0
                            ).toLocaleString()}
                          </span>
                          <span>📈 {video.engagementRate}%</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <p>YouTube data not available. Please log in with YouTube.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
