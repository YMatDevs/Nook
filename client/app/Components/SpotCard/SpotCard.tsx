import {
    Card,
    CardActionArea,
    CardContent,
    CardMedia,
    Typography,
} from "@mui/material";

import type { Spot } from "~/Entities/Spot";

export default function SpotCard({ spot }: { spot: Spot }) {
    return (
        <Card
            sx={{
                width: 320,
                borderRadius: 3,
                overflow: "hidden",
            }}
        >
            <CardActionArea>
                {spot.img_url && (
                    <CardMedia
                        component="img"
                        height="180"
                        image={spot.img_url}
                        alt={spot.Title}
                        sx={{
                            objectFit: "cover",
                        }}
                    />
                )}

                <CardContent sx={{ p: 2.5 }}>
                    <Typography
                        variant="h6"
                        component="h2"
                        gutterBottom
                        sx={{ fontWeight: 600 }}
                    >
                        {spot.Title}
                    </Typography>

                    {spot.description && (
                        <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{
                                display: "-webkit-box",
                                WebkitLineClamp: 3,
                                WebkitBoxOrient: "vertical",
                                overflow: "hidden",
                            }}
                        >
                            {spot.description}
                        </Typography>
                    )}
                </CardContent>
            </CardActionArea>
        </Card>
    );
}