import { useParams } from 'react-router';
import { useSelector } from 'react-redux';
import { Box, Typography, Card, CardMedia, CardContent, Rating } from '@mui/material';

const BookDetailPage = () => {
    const { id } = useParams();
    const { books } = useSelector((state) => state.book);
    const book = books.find(b => b.id == id);

    if (!book) {
        return <Typography>Книга не знайдена</Typography>;
    }

    return (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
            <Card sx={{ maxWidth: 600 }}>
                <CardMedia
                    component="img"
                    height="400"
                    image={book.image || "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/No-Image-Placeholder.svg/1665px-No-Image-Placeholder.svg.png"}
                    alt={book.title}
                />
                <CardContent>
                    <Typography variant="h4" component="div">
                        {book.title}
                    </Typography>
                    <Typography variant="h6" color="text.secondary">
                        Автор: {book.author}
                    </Typography>
                    <Typography variant="body1" sx={{ mt: 2 }}>
                        Рейтинг: <Rating readOnly max={10} value={book.rating * 2} />
                    </Typography>
                    {book.description && (
                        <Typography variant="body2" sx={{ mt: 2 }}>
                            {book.description}
                        </Typography>
                    )}
                </CardContent>
            </Card>
        </Box>
    );
};

export default BookDetailPage;