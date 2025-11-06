import React from 'react'
import '../assets/all css/Collection.css'
import { Dropdown, Row, Col, Image } from "react-bootstrap";
import collec from "../api/collec.json";
import { Link } from 'react-router-dom';

function Collection() {
    return (

        <>
            <div className="collection container">
                <hr className="mb-4" />
                <div className="row mt-5">

                    <div className="col-md-3">
                        <h2 className="left-title">FILTERS</h2>


                        <div className="filter-box">
                            <h3 className="filter-title">CATEGORIES</h3>
                            <div className="form-check mb-2">
                                <input className="form-check-input" type="checkbox" id="men" />
                                <label className="form-check-label filter-label" htmlFor="men">Men</label>
                            </div>
                            <div className="form-check mb-2">
                                <input className="form-check-input" type="checkbox" id="women" />
                                <label className="form-check-label filter-label" htmlFor="women">Women</label>
                            </div>
                            <div className="form-check">
                                <input className="form-check-input" type="checkbox" id="kids" />
                                <label className="form-check-label filter-label" htmlFor="kids">Kids</label>
                            </div>
                        </div>

                        <div className="filter-box">
                            <h3 className="filter-title">TYPE</h3>
                            <div className="form-check mb-2">
                                <input className="form-check-input" type="checkbox" id="topwear" />
                                <label className="form-check-label filter-label" htmlFor="topwear">Topwear</label>
                            </div>
                            <div className="form-check mb-2">
                                <input className="form-check-input" type="checkbox" id="bottomwear" />
                                <label className="form-check-label filter-label" htmlFor="bottomwear">Bottomwear</label>
                            </div>
                            <div className="form-check">
                                <input className="form-check-input" type="checkbox" id="winterwear" />
                                <label className="form-check-label filter-label" htmlFor="winterwear">Winterwear</label>
                            </div>
                        </div>
                    </div>


                    <div className="col-md-9">
                        <div className="collection">
                            <h2 className="right-title"><span>ALL</span> COLLECTIONS</h2>
                            <Dropdown className='right-title-2'>
                                <Dropdown.Toggle variant="" id="dropdown-basic">
                                    Sort by: Relavent
                                </Dropdown.Toggle>

                                <Dropdown.Menu>
                                    <Dropdown.Item className='dropdown-item' href="#/action-1">Sort by: Relavent</Dropdown.Item>
                                    <Dropdown.Item className='dropdown-item' href="#/action-2">Sort by: Low to High</Dropdown.Item>
                                    <Dropdown.Item className='dropdown-item' href="#/action-3">Sort by: High to Low</Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown>
                        </div>
                        <div className="all-collection">
                            <Row className="g-3">
                                {collec.map(({ id, title, price, imgSrc, alt }) => (
                                    <Col className='all-cols' key={id} xs={12} sm={6} md={4} lg={4} xl={3}>
                                         <Link to={`/productDetail/${id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                                        <Image
                                            src={imgSrc}
                                            alt={alt}
                                            rounded

                                            style={{
                                                objectFit: "cover",
                                                height: "300px",
                                                width: "100%",
                                            }}
                                        />
                                        <h3 className="mt-2 text-bottom">{title}</h3>
                                        <p className="text-bottom-2">{price}</p>
                                        </Link>
                                    </Col>
                                ))}
                            </Row>
                        </div>
                    </div>
                </div>

            </div>
        </>
    )
}

export default Collection