import { it, expect, describe, vi } from 'vitest';  // ✅ added vi import
import { Product } from './Product';
import { render, screen } from '@testing-library/react';

describe('Product component', () => {
    it('displays the product details correctly', () => {
        const product = {  // ✅ fixed object syntax (removed extra {)
            id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
            image: "images/products/athletic-cotton-socks-6-pairs.jpg",
            name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
            rating: {
                stars: 4.5,
                count: 87
            },
            priceCents: 1090,
            keywords: ["socks", "sports", "apparel"]
        };  // ✅ added missing closing }; 

        const loadCart = vi.fn();  // ✅ moved outside product object

        render(<Product product={product} loadCart={loadCart} />);

        expect(screen.getByText('Black and Gray Athletic Cotton Socks - 6 Pairs')).toBeInTheDocument();
    });  // ✅ added missing closing );
});