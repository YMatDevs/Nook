import { Box, Container, Grid, Typography } from "@mui/material";
import SpotCard from "~/Components/SpotCard/SpotCard";
import type { Spot } from "~/Entities/Spot";

const spots: Spot[] = [
    {
        Title: "Marina Beach",
        img_url: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220",
        description:
            "One of the most famous beaches in Chennai, known for its long coastline, evening walks, and beautiful sunsets.",
    },
    {
        Title: "Brihadeeswarar Temple",
        img_url: "https://images.unsplash.com/photo-1600100397608-f010e70f2f3d",
        description:
            "A magnificent Chola-era temple in Thanjavur, famous for its massive vimana and remarkable Dravidian architecture.",
    },
    {
        Title: "Ooty Lake",
        img_url: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2",
        description:
            "A scenic artificial lake surrounded by the hills of Ooty, popular for boating and relaxing by the water.",
    },
    {
        Title: "Meenakshi Amman Temple",
        img_url: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220",
        description:
            "A historic temple complex in Madurai renowned for its towering gopurams covered with thousands of colorful sculptures.",
    },
    {
        Title: "Kodaikanal Pine Forest",
        img_url: "https://images.unsplash.com/photo-1448375240586-882707db888b",
        description:
            "A peaceful pine forest offering cool weather, scenic trails, and a quiet escape into nature.",
    },
    {
        Title: "Mahabalipuram Shore Temple",
        img_url: "https://images.unsplash.com/photo-1590050752117-23a9d4c2a7a5",
        description:
            "An ancient structural temple overlooking the Bay of Bengal, built during the Pallava period.",
    },
    {
        Title: "Nilgiri Mountain Railway",
        img_url: "https://images.unsplash.com/photo-1474487548417-781cb71495f3",
        description:
            "A historic mountain railway winding through the Nilgiri hills, famous for its scenic routes and heritage locomotives.",
    },
    {
        Title: "Street Food Stall",
        img_url: "https://images.unsplash.com/photo-1552566626-52f8b828add9",
        description:
            "A small local food stall serving freshly prepared snacks and traditional street food near the city market.",
    },
    {
        Title: "Ancient Stone Inscription",
        img_url: "https://images.unsplash.com/photo-1609766857041-ed402ea8069a",
        description:
            "A weathered stone inscription discovered near an old temple, containing historical writing from a bygone era.",
    },
    {
        Title: "Tea Plantation",
        img_url: "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9",
        description:
            "Lush green tea plantations covering the hills, with narrow paths running between rows of carefully maintained tea bushes.",
    },
];

export default function Home() {
    return (
        <Container maxWidth="xl" sx={{ py: 4 }}>
            <Typography
                component="h1"
                variant="h4"
                sx={{ mb: 4, fontWeight: 600 }}
            >
                Explore Spots
            </Typography>

            <Grid container spacing={3}>
                {spots.map((spot) => (
                    <Grid key={spot.Title} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                        <SpotCard spot={spot} />
                    </Grid>
                ))}
            </Grid>
        </Container>
    );
}