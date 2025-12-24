import Link from "next/link";
import Image from "next/image";
import products from "@/data/products.json";
import ProductCard from "./ProductCard";

const ArrivalOne = () => {
  return (
    <section className="arrival-product padding-y-120 section-bg position-relative z-index-1">
      <Image
        src="/assets/images/gradients/product-gradient.png"
        alt=""
        className="bg--gradient white-version"
        width={200}
        height={200}
      />
      <Image
        src="/assets/images/shapes/element2.png"
        alt=""
        className="element one"
        width={200}
        height={200}
      />
      <div className="container container-two">
        <div className="section-heading">
          <h3 className="section-heading__title">New Arrival Products</h3>
        </div>
        <ul
          className="nav common-tab justify-content-center nav-pills mb-48"
          id="pills-tab"
          role="tablist"
        >
          <li className="nav-item" role="presentation">
            <button
              className="nav-link active"
              id="pills-all-tab"
              data-bs-toggle="pill"
              data-bs-target="#pills-all"
              type="button"
              role="tab"
              aria-controls="pills-all"
              aria-selected="true"
            >
              All Item
            </button>
          </li>
          <li className="nav-item" role="presentation">
            <button
              className="nav-link"
              id="pills-wordPress-tab"
              data-bs-toggle="pill"
              data-bs-target="#pills-wordPress"
              type="button"
              role="tab"
              aria-controls="pills-wordPress"
              aria-selected="false"
            >
              wordPress
            </button>
          </li>
          <li className="nav-item" role="presentation">
            <button
              className="nav-link"
              id="pills-php-tab"
              data-bs-toggle="pill"
              data-bs-target="#pills-php"
              type="button"
              role="tab"
              aria-controls="pills-php"
              aria-selected="false"
            >
              php
            </button>
          </li>
          <li className="nav-item" role="presentation">
            <button
              className="nav-link"
              id="pills-siteTemplate-tab"
              data-bs-toggle="pill"
              data-bs-target="#pills-siteTemplate"
              type="button"
              role="tab"
              aria-controls="pills-siteTemplate"
              aria-selected="false"
            >
              site Template
            </button>
          </li>
          <li className="nav-item" role="presentation">
            <button
              className="nav-link"
              id="pills-blogging-tab"
              data-bs-toggle="pill"
              data-bs-target="#pills-blogging"
              type="button"
              role="tab"
              aria-controls="pills-blogging"
              aria-selected="false"
            >
              blogging
            </button>
          </li>
          <li className="nav-item" role="presentation">
            <button
              className="nav-link"
              id="pills-marketing-tab"
              data-bs-toggle="pill"
              data-bs-target="#pills-marketing"
              type="button"
              role="tab"
              aria-controls="pills-marketing"
              aria-selected="false"
            >
              marketing
            </button>
          </li>
          <li className="nav-item" role="presentation">
            <button
              className="nav-link"
              id="pills-plugins-tab"
              data-bs-toggle="pill"
              data-bs-target="#pills-plugins"
              type="button"
              role="tab"
              aria-controls="pills-plugins"
              aria-selected="false"
            >
              plugins
            </button>
          </li>
          <li className="nav-item" role="presentation">
            <button
              className="nav-link"
              id="pills-uiTemplate-tab"
              data-bs-toggle="pill"
              data-bs-target="#pills-uiTemplate"
              type="button"
              role="tab"
              aria-controls="pills-uiTemplate"
              aria-selected="false"
            >
              UI Template
            </button>
          </li>
        </ul>
        <div className="tab-content" id="pills-tabContent">
          <div
            className="tab-pane fade show active"
            id="pills-all"
            role="tabpanel"
            aria-labelledby="pills-all-tab"
            tabIndex={0}
          >
            <div className="row gy-4">
              {products.map((product) => (
                <div className="col-xl-3 col-lg-4 col-sm-6" key={product.id}>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>
          <div
            className="tab-pane fade"
            id="pills-wordPress"
            role="tabpanel"
            aria-labelledby="pills-wordPress-tab"
            tabIndex={0}
          >
            <div className="row gy-4">
              {products
                .filter((product) => product.category === "wordPress")
                .map((product) => (
                  <div className="col-xl-3 col-lg-4 col-sm-6" key={product.id}>
                    <ProductCard product={product} />
                  </div>
                ))}
            </div>
          </div>
          <div
            className="tab-pane fade"
            id="pills-php"
            role="tabpanel"
            aria-labelledby="pills-php-tab"
            tabIndex={0}
          >
            <div className="row gy-4">
              {products
                .filter((product) => product.category === "php")
                .map((product) => (
                  <div className="col-xl-3 col-lg-4 col-sm-6" key={product.id}>
                    <ProductCard product={product} />
                  </div>
                ))}
            </div>
          </div>
          <div
            className="tab-pane fade"
            id="pills-siteTemplate"
            role="tabpanel"
            aria-labelledby="pills-siteTemplate-tab"
            tabIndex={0}
          >
            <div className="row gy-4">
              {products
                .filter((product) => product.category === "siteTemplate")
                .map((product) => (
                  <div className="col-xl-3 col-lg-4 col-sm-6" key={product.id}>
                    <ProductCard product={product} />
                  </div>
                ))}
            </div>
          </div>
          <div
            className="tab-pane fade"
            id="pills-blogging"
            role="tabpanel"
            aria-labelledby="pills-blogging-tab"
            tabIndex={0}
          >
            <div className="row gy-4">
              {products
                .filter((product) => product.category === "blogging")
                .map((product) => (
                  <div className="col-xl-3 col-lg-4 col-sm-6" key={product.id}>
                    <ProductCard product={product} />
                  </div>
                ))}
            </div>
          </div>
          <div
            className="tab-pane fade"
            id="pills-marketing"
            role="tabpanel"
            aria-labelledby="pills-marketing-tab"
            tabIndex={0}
          >
            <div className="row gy-4">
              {products
                .filter((product) => product.category === "marketing")
                .map((product) => (
                  <div className="col-xl-3 col-lg-4 col-sm-6" key={product.id}>
                    <ProductCard product={product} />
                  </div>
                ))}
            </div>
          </div>
          <div
            className="tab-pane fade"
            id="pills-plugins"
            role="tabpanel"
            aria-labelledby="pills-plugins-tab"
            tabIndex={0}
          >
            <div className="row gy-4">
              {products
                .filter((product) => product.category === "plugins")
                .map((product) => (
                  <div className="col-xl-3 col-lg-4 col-sm-6" key={product.id}>
                    <ProductCard product={product} />
                  </div>
                ))}
            </div>
          </div>
          <div
            className="tab-pane fade"
            id="pills-uiTemplate"
            role="tabpanel"
            aria-labelledby="pills-uiTemplate-tab"
            tabIndex={0}
          >
            <div className="row gy-4">
              {products
                .filter((product) => product.category === "uiTemplate")
                .map((product) => (
                  <div className="col-xl-3 col-lg-4 col-sm-6" key={product.id}>
                    <ProductCard product={product} />
                  </div>
                ))}
            </div>
          </div>
        </div>
        <div className="text-center mt-64">
          <Link scroll={false}
            href="/all-product"
            className="btn btn-main btn-lg pill fw-300"
          >
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ArrivalOne;
