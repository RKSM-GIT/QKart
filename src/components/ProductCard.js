import { AddShoppingCartOutlined } from "@mui/icons-material";
import {
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Rating,
  Typography,
} from "@mui/material";
import React from "react";
import "./ProductCard.css";

const ProductCard = ({ product, handleAddToCart }) => {
  return (
    <Card className="card">
      <CardMedia
        component="img"
        height="194"
        image={product.image}
        alt={product.name}
      />
      <CardContent>
        <Typography color="textSecondary" variant="h5" className="card-text">
          {product.name}
        </Typography>
        <Typography variant="subtitle2" sx={{fontWeight: 600}} className="card-text">
          ${product.cost}
        </Typography>
        <Rating name="product-rating" value={product.rating} precision={0.5} readOnly className="card-text"/>
      </CardContent>
      <CardActions className="card-actions">
        <Button onClick={handleAddToCart} className="card-button" variant="contained"><AddShoppingCartOutlined className="add-card-icon" />ADD TO CART</Button>
      </CardActions>
    </Card>
  );
};

export default ProductCard;
