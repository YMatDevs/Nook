import { Button, Card, CardContent, CardHeader, Container, Stack, TextField } from "@mui/material";



export default function LoginPage() {
    return (
        <Container maxWidth="sm" sx={{ alignItems: "center", minHeight: "100dvh", display: "flex" }} >
            <Card sx={{ width: "100%" }}>
                <CardHeader title="Sign in" />

                <CardContent>
                    <Stack spacing={2}>
                        <TextField
                            label="Email"
                            type="email"
                            autoComplete="email"
                            fullWidth
                        />

                        <TextField
                            label="Password"
                            type="password"
                            autoComplete="current-password"
                            fullWidth
                        />

                        <Button variant="contained" fullWidth>
                            Sign in
                        </Button>
                    </Stack>
                </CardContent>
            </Card>
        </Container>
    );
}