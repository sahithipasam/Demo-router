import React, { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Card,
  CardContent,
  CircularProgress,
} from "@mui/material";

export default function ViewPost() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching posts:", err);
        setLoading(false);
      });
  }, []);

  if (loading)
    return (
      <Container sx={{ textAlign: "center", marginTop: "40px" }}>
        <CircularProgress />
        <Typography variant="h6" sx={{ marginTop: "10px" }}>
          Loading Posts...
        </Typography>
      </Container>
    );

  return (
    <Container sx={{ marginTop: "100px" }}>
      <Typography variant="h4" gutterBottom>
        Latest Posts
      </Typography>

      {posts.slice(0, 5).map((post) => (
        <Card
          key={post.id}
          sx={{ marginBottom: "15px", backgroundColor: "#fafafa" }}
        >
          <CardContent>
            <Typography variant="h6" gutterBottom>
              {post.title}
            </Typography>
            <Typography variant="body2">{post.body}</Typography>
          </CardContent>
        </Card>
      ))}
    </Container>
    
  );
}
