"use client";

import ArrowForwardOutlinedIcon from "@mui/icons-material/ArrowForwardOutlined";
import RestaurantMenuOutlinedIcon from "@mui/icons-material/RestaurantMenuOutlined";
import StarBorderOutlinedIcon from "@mui/icons-material/StarBorderOutlined";
import { Button } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { PublicUser } from "@/types/auth";
import type { SiteMediaItem } from "@/types/siteMedia";
import type { HomeFlashSale as HomeFlashSaleData } from "@/types/flashSale";
import HomeFlashSale from "./HomeFlashSale";
import HomePersonalizedSections from "./HomePersonalizedSections";
import { nearbyFoods } from "./homeData";
import type { HomeCategory, HomeRestaurant } from "./homeData";
import type { CustomerOrderSummary } from "@/types/customerOrders";
import type { PublicVoucher } from "@/types/voucher";
import type { FavoriteRestaurant } from "@/lib/data/favoriteRestaurants";

type HomePageProps = {
  user: PublicUser | null;
  categories: HomeCategory[];
  featuredRestaurants: HomeRestaurant[];
  heroImage: SiteMediaItem;
  flashSale: HomeFlashSaleData | null;
  orders: CustomerOrderSummary[];
  vouchers: PublicVoucher[];
  favorites: FavoriteRestaurant[];
};

export default function HomePage({
  user,
  categories,
  featuredRestaurants,
  heroImage,
  flashSale,
  orders,
  vouchers,
  favorites,
}: HomePageProps) {
  const router = useRouter();

  return (
    <div className="home-experience">
      <main className="home-main">
        <section
          id="home-hero"
          className="home-hero"
          aria-label="Mâm món Việt nổi bật"
        >
          <div className="home-hero__media">
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.altText}
              fill
              priority
              unoptimized
              sizes="(max-width: 760px) 100vw, 1200px"
            />
          </div>
          <div className="home-hero__content">
            <p className="home-hero__eyebrow">Giao nhanh quanh bạn</p>
            <h1>Hôm nay ăn gì?</h1>
            <p>
              Khám phá món ngon quanh bạn và đặt giao tận nơi.
            </p>
            <Button
              variant="contained"
              endIcon={<ArrowForwardOutlinedIcon />}
              onClick={() => router.push("/restaurants")}
            >
              Đặt món ngay
            </Button>
          </div>
        </section>

        <section id="featured-categories" className="home-section">
          <h2>Danh Mục Nổi Bật</h2>
          <div className="home-category-grid">
            {categories.length === 0 ? (
              <p className="home-category-empty">Danh mục món ăn đang được cập nhật.</p>
            ) : categories.map((category) => (
              <button key={category.id} className="home-category-card" type="button" onClick={() => router.push(`/restaurants?category=${encodeURIComponent(category.id)}`)}>
                <span className="home-category-card__icon">
                  {category.imageUrl ? <Image src={category.imageUrl} alt={category.altText} width={64} height={64} unoptimized /> : <RestaurantMenuOutlinedIcon />}
                </span>
                <span>{category.label}</span>
              </button>
            ))}
          </div>
        </section>

        <HomePersonalizedSections
          isAuthenticated={Boolean(user)}
          orders={orders}
          vouchers={vouchers}
          favorites={favorites}
        />

        {flashSale ? <HomeFlashSale campaign={flashSale} /> : null}

        <section id="featured-restaurants" className="home-section">
          <div className="home-section__heading">
            <h2>Nhà Hàng Nổi Bật</h2>
            <Link href="/restaurants" className="home-section__all-link">
              Xem tất cả
            </Link>
          </div>
          <div className="home-restaurant-grid">
            {featuredRestaurants.length ? featuredRestaurants.map((restaurant) => (
              <Link
                className="home-restaurant-card"
                href={`/restaurants/${restaurant.slug}`}
                key={restaurant.slug}
              >
                <div className="home-card-media">
                  <Image
                    src={restaurant.image}
                    alt={restaurant.imageAlt}
                    fill
                    unoptimized
                    sizes="(max-width: 760px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="home-restaurant-card__body">
                  <h3>{restaurant.name}</h3>
                  <p>
                    <StarBorderOutlinedIcon fontSize="inherit" />
                    <span>{restaurant.rating}</span>
                    <span aria-hidden="true">.</span>
                    <span>{restaurant.time}</span>
                  </p>
                </div>
              </Link>
            )) : (
              <div className="home-restaurant-empty">
                <p style={{ margin: "0 0 12px" }}>Hiện chưa có nhà hàng nổi bật trong khu vực này.</p>
                <Link href="/restaurants" className="home-section__all-link">
                  Khám phá tất cả nhà hàng
                </Link>
              </div>
            )}
          </div>
        </section>

        <section className="home-section">
          <h2>Món Ngon Gần Bạn</h2>
          <div className="home-food-grid">
            {nearbyFoods.map((food) => (
              <Link
                className="home-food-card"
                href={`/restaurants?q=${encodeURIComponent(food.name)}`}
                key={food.name}
              >
                <div className="home-food-card__media">
                  <Image
                    src={food.image}
                    alt={food.name}
                    fill
                    sizes="(max-width: 760px) 50vw, (max-width: 1024px) 33vw, 16vw"
                  />
                </div>
                <h3>{food.name}</h3>
              </Link>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}
