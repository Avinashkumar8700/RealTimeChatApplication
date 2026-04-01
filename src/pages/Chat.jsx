import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const Chat = () => {
    useEffect(() => {
        // Initialize tooltips
        const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
        tooltipTriggerList.map(function (tooltipTriggerEl) {
            return new window.bootstrap.Tooltip(tooltipTriggerEl)
        })
    }, []);

    return (
        <>
            <div className="chat chat-messages show" id="middle">
                <div>
                    <div className="chat-header">
                        <div className="user-details">
                            <div className="d-xl-none">
                                <Link className="text-muted chat-close me-2" to="#">
                                    <i className="fas fa-arrow-left"></i>
                                </Link>
                            </div>
                            <div className="avatar avatar-lg online flex-shrink-0">
                                <img src="/assets/img/profiles/avatar-06.jpg" className="rounded-circle" alt="image" />
                            </div>
                            <div className="ms-2 overflow-hidden">
                                <h6>Edward Lietz</h6>
                                <span className="last-seen">Online</span>
                            </div>
                        </div>
                        <div className="chat-options">
                            <ul>
                                <li>
                                    <Link href="javascript:void(0)" className="btn chat-search-btn" data-bs-toggle="tooltip" data-bs-placement="bottom" title="Search">
                                        <i className="ti ti-search"></i>
                                    </Link>
                                </li>
                                <li data-bs-toggle="tooltip" data-bs-placement="bottom" title="Video Call">
                                    <Link href="javascript:void(0)" className="btn" data-bs-toggle="modal" data-bs-target="#video-call">
                                        <i className="ti ti-video"></i>
                                    </Link>
                                </li>
                                <li data-bs-toggle="tooltip" data-bs-placement="bottom" title="Voice Call">
                                    <Link href="javascript:void(0)" className="btn" data-bs-toggle="modal" data-bs-target="#voice_call">
                                        <i className="ti ti-phone"></i>
                                    </Link>
                                </li>
                                <li title="Contact Info" data-bs-toggle="tooltip" data-bs-placement="bottom">
                                    <Link href="javascript:void(0)" className="btn" data-bs-toggle="offcanvas" data-bs-target="#contact-profile">
                                        <i className="ti ti-info-circle"></i>
                                    </Link>
                                </li>
                                <li>
                                    <Link className="btn no-bg" to="#" data-bs-toggle="dropdown">
                                        <i className="ti ti-dots-vertical"></i>
                                    </Link>
                                    <ul className="dropdown-menu dropdown-menu-end p-3">
                                        <li><Link to="/index-2" className="dropdown-item"><i className="ti ti-x me-2"></i>Close Chat</Link></li>
                                        <li><Link to="#" className="dropdown-item" data-bs-toggle="modal" data-bs-target="#mute-notification"><i className="ti ti-volume-off me-2"></i>Mute Notification</Link></li>
                                        <li><Link to="#" className="dropdown-item" data-bs-toggle="modal" data-bs-target="#disappearing-messages"><i className="ti ti-clock-hour-4 me-2"></i>Disappearing Message</Link></li>
                                        <li><Link to="#" className="dropdown-item" data-bs-toggle="modal" data-bs-target="#clear-chat"><i className="ti ti-clear-all me-2"></i>Clear Message</Link></li>
                                        <li><Link to="#" className="dropdown-item" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete Chat</Link></li>
                                        <li><Link to="#" className="dropdown-item" data-bs-toggle="modal" data-bs-target="#report-user"><i className="ti ti-thumb-down me-2"></i>Report</Link></li>
                                        <li><Link to="#" className="dropdown-item" data-bs-toggle="modal" data-bs-target="#block-user"><i className="ti ti-ban me-2"></i>Block</Link></li>
                                    </ul>
                                </li>
                            </ul>
                        </div>

                        <div className="chat-search search-wrap contact-search">
                            <form>
                                <div className="input-group">
                                    <input type="text" className="form-control" placeholder="Search Contacts" />
                                    <span className="input-group-text"><i className="ti ti-search"></i></span>
                                </div>
                            </form>
                        </div>

                    </div>
                    <div className="chat-body chat-page-group slimscroll">
                        <div className="messages">
                            <div className="chats">
                                <div className="chat-avatar">
                                    <img src="/assets/img/profiles/avatar-06.jpg" className="rounded-circle" alt="image" />
                                </div>
                                <div className="chat-content">
                                    <div className="chat-profile-name">
                                        <h6>Edward Lietz<i className="ti ti-circle-filled fs-7 mx-2"></i><span className="chat-time">02:39 PM</span><span className="msg-read success"><i className="ti ti-checks"></i></span></h6>
                                    </div>
                                    <div className="chat-info">
                                        <div className="message-content">
                                            Hi there! I'm interested in your services.
                                            <div className="emoj-group">
                                                <ul>
                                                    <li className="emoj-action"><Link to="#"><i className="ti ti-mood-smile"></i></Link>
                                                        <div className="emoj-group-list">
                                                            <ul>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-02.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-05.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-06.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-07.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-08.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-03.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-10.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-09.svg" alt="Icon" /></Link></li>
                                                                <li className="add-emoj"><Link to="#"><i className="ti ti-plus"></i></Link></li>
                                                            </ul>
                                                        </div>
                                                    </li>
                                                    <li><Link to="#" data-bs-toggle="modal" data-bs-target="#forward-message"><i className="ti ti-arrow-forward-up"></i></Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="chat-actions">
                                            <Link className="#" to="#" data-bs-toggle="dropdown">
                                                <i className="ti ti-dots-vertical"></i>
                                            </Link>
                                            <ul className="dropdown-menu dropdown-menu-end p-3">
                                                <li><Link className="dropdown-item reply-btn" to="#"><i className="ti ti-corner-up-left me-2"></i>Reply</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Forward</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-file-export me-2"></i>Copy</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#message-delete"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archeive Chat</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chat</Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="chat-profile-name">
                                        <h6>Edward Lietz<i className="ti ti-circle-filled fs-7 mx-2"></i><span className="chat-time">02:39 PM</span><span className="msg-read success"><i className="ti ti-checks"></i></span></h6>
                                    </div>
                                    <div className="chat-info">
                                        <div className="message-content">
                                            Can you tell me more about what you offer?, Can you explain it breifly...
                                            <div className="emoj-group">
                                                <ul>
                                                    <li className="emoj-action"><Link to="#"><i className="ti ti-mood-smile"></i></Link>
                                                        <div className="emoj-group-list">
                                                            <ul>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-02.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-05.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-06.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-07.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-08.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-03.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-10.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-09.svg" alt="Icon" /></Link></li>
                                                                <li className="add-emoj"><Link to="#"><i className="ti ti-plus"></i></Link></li>
                                                            </ul>
                                                        </div>
                                                    </li>
                                                    <li><Link to="#" data-bs-toggle="modal" data-bs-target="#forward-message"><i className="ti ti-arrow-forward-up"></i></Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="chat-actions">
                                            <Link className="#" to="#" data-bs-toggle="dropdown">
                                                <i className="ti ti-dots-vertical"></i>
                                            </Link>
                                            <ul className="dropdown-menu dropdown-menu-end p-3">
                                                <li><Link className="dropdown-item reply-btn" to="#"><i className="ti ti-corner-up-left me-2"></i>Reply</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Forward</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-file-export me-2"></i>Copy</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#message-delete"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archeive Chat</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chat</Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="chats chats-right">
                                <div className="chat-content">
                                    <div className="chat-profile-name text-end">
                                        <h6>You<i className="ti ti-circle-filled fs-7 mx-2"></i><span className="chat-time">02:39 PM</span><span className="msg-read success"><i className="ti ti-checks"></i></span></h6>
                                    </div>
                                    <div className="chat-info">
                                        <div className="chat-actions">
                                            <Link className="#" to="#" data-bs-toggle="dropdown">
                                                <i className="ti ti-dots-vertical"></i>
                                            </Link>
                                            <ul className="dropdown-menu dropdown-menu-end p-3">
                                                <li><Link className="dropdown-item reply-btn" to="#"><i className="ti ti-corner-up-left me-2"></i>Reply</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Forward</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-file-export me-2"></i>Copy</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#message-delete"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archeive Chat</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chat</Link></li>
                                            </ul>
                                        </div>
                                        <div className="message-content">
                                            Hello! Absolutely, we provide a range of services tailored to meet various business needs. Could you specify what you're looking for?
                                            <div className="emoj-group">
                                                <ul>
                                                    <li className="emoj-action"><Link to="#"><i className="ti ti-mood-smile"></i></Link>
                                                        <div className="emoj-group-list">
                                                            <ul>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-02.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-05.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-06.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-07.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-08.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-03.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-10.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-09.svg" alt="Icon" /></Link></li>
                                                                <li className="add-emoj"><Link to="#"><i className="ti ti-plus"></i></Link></li>
                                                            </ul>
                                                        </div>
                                                    </li>
                                                    <li><Link to="#" data-bs-toggle="modal" data-bs-target="#forward-message"><i className="ti ti-arrow-forward-up"></i></Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="emonji-wrap">
                                        <Link to="#"><img src="/assets/img/icons/emonji-02.svg" className="me-2" alt="icon" />24</Link>
                                        <Link to="#"><img src="/assets/img/icons/emonji-03.svg" className="me-2" alt="icon" />15</Link>
                                        <Link to="#"><img src="/assets/img/icons/emonji-04.svg" className="me-2" alt="icon" />15</Link>
                                    </div>
                                </div>
                                <div className="chat-avatar">
                                    <img src="/assets/img/profiles/avatar-17.jpg" className="rounded-circle dreams_chat" alt="image" />
                                </div>
                            </div>
                            <div className="chat-line">
                                <span className="chat-date">Today, July 24</span>
                            </div>
                            <div className="chats">
                                <div className="chat-avatar">
                                    <img src="/assets/img/profiles/avatar-02.jpg" className="rounded-circle dreams_chat" alt="image" />
                                </div>
                                <div className="chat-content">
                                    <div className="chat-profile-name">
                                        <h6>Edward Lietz<i className="ti ti-circle-filled fs-7 mx-2"></i><span className="chat-time">02:39 PM</span><span className="msg-read success"><i className="ti ti-checks"></i></span></h6>
                                    </div>
                                    <div className="message-content bg-transparent p-0">
                                        <div className="message-audio">
                                            <audio controls="">
                                                <source src="/assets/img/audio/audio.mp3" type="audio/mpeg" />
                                                Your browser does not support the audio element.
                                            </audio>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="chats chats-right">
                                <div className="chat-content">
                                    <div className="chat-profile-name justify-content-end">
                                        <h6>You<i className="ti ti-circle-filled fs-7 mx-2"></i><span className="chat-time">02:39 PM</span><span className="msg-read success"><i className="ti ti-checks"></i></span></h6>
                                    </div>
                                    <div className="message-content">
                                        <div className="file-attach">
                                            <span className="file-icon">
                                                <i className="ti ti-files"></i>
                                            </span>
                                            <div className="ms-2 overflow-hidden">
                                                <h6 className="mb-1">Ecommerce.zip</h6>
                                                <p>14.23 KB</p>
                                            </div>
                                            <Link to="#" className="download-icon">
                                                <i className="ti ti-download"></i>
                                            </Link>
                                        </div>
                                        <div className="emoj-group wrap-emoji-group ">
                                            <ul>
                                                <li className="emoj-action"><Link to="#"><i className="ti ti-mood-smile"></i></Link>
                                                    <div className="emoj-group-list">
                                                        <ul>
                                                            <li><Link to="#"><img src="/assets/img/icons/emonji-02.svg" alt="Icon" /></Link></li>
                                                            <li><Link to="#"><img src="/assets/img/icons/emonji-05.svg" alt="Icon" /></Link></li>
                                                            <li><Link to="#"><img src="/assets/img/icons/emonji-06.svg" alt="Icon" /></Link></li>
                                                            <li><Link to="#"><img src="/assets/img/icons/emonji-07.svg" alt="Icon" /></Link></li>
                                                            <li><Link to="#"><img src="/assets/img/icons/emonji-08.svg" alt="Icon" /></Link></li>
                                                            <li className="add-emoj"><Link to="#"><i className="ti ti-plus"></i></Link></li>
                                                        </ul>
                                                    </div>
                                                </li>
                                                <li><Link to="#" data-bs-toggle="modal" data-bs-target="#forward-message"><i className="ti ti-arrow-forward-up"></i></Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                                <div className="chat-avatar">
                                    <img src="/assets/img/profiles/avatar-17.jpg" className="rounded-circle dreams_chat" alt="image" />
                                </div>
                            </div>
                            <div className="chats">
                                <div className="chat-avatar">
                                    <img src="/assets/img/profiles/avatar-06.jpg" className="rounded-circle" alt="image" />
                                </div>
                                <div className="chat-content">
                                    <div className="chat-profile-name">
                                        <h6>Edward Lietz<i className="ti ti-circle-filled fs-7 mx-2"></i><span className="chat-time">02:39 PM</span><span className="msg-read success"><i className="ti ti-checks"></i></span></h6>
                                    </div>
                                    <div className="chat-info">
                                        <div className="message-content">
                                            Hi there! I'm interested in learning more
                                            <div className="emoj-group">
                                                <ul>
                                                    <li className="emoj-action"><Link to="#"><i className="ti ti-mood-smile"></i></Link>
                                                        <div className="emoj-group-list">
                                                            <ul>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-02.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-05.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-06.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-07.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-08.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-03.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-10.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-09.svg" alt="Icon" /></Link></li>
                                                                <li className="add-emoj"><Link to="#"><i className="ti ti-plus"></i></Link></li>
                                                            </ul>
                                                        </div>
                                                    </li>
                                                    <li><Link to="#" data-bs-toggle="modal" data-bs-target="#forward-message"><i className="ti ti-arrow-forward-up"></i></Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="chat-actions">
                                            <Link className="#" to="#" data-bs-toggle="dropdown">
                                                <i className="ti ti-dots-vertical"></i>
                                            </Link>
                                            <ul className="dropdown-menu dropdown-menu-end p-3">
                                                <li><Link className="dropdown-item reply-btn" to="#"><i className="ti ti-corner-up-left me-2"></i>Reply</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Forward</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-file-export me-2"></i>Copy</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#message-delete"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archeive Chat</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chat</Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="emonji-wrap">
                                        <Link to="#"><img src="/assets/img/icons/emonji-02.svg" className="me-2" alt="icon" />24</Link>
                                        <Link to="#"><img src="/assets/img/icons/emonji-03.svg" className="me-2" alt="icon" />15</Link>
                                        <Link to="#"><img src="/assets/img/icons/emonji-04.svg" className="me-2" alt="icon" />15</Link>
                                    </div>
                                </div>
                            </div>
                            <div className="chats">
                                <div className="chat-avatar">
                                    <img src="/assets/img/profiles/avatar-06.jpg" className="rounded-circle" alt="image" />
                                </div>
                                <div className="chat-content">
                                    <div className="chat-profile-name">
                                        <h6>Edward Lietz<i className="ti ti-circle-filled fs-7 mx-2"></i><span className="chat-time">02:39 PM</span><span className="msg-read success"><i className="ti ti-checks"></i></span></h6>
                                    </div>
                                    <div className="chat-info">
                                        <div className="message-content">
                                            <div className="chat-img">
                                                <div className="img-wrap">
                                                    <img src="/assets/img/gallery/gallery-01.jpg" alt="img" />
                                                    <div className="img-overlay">
                                                        <Link className="gallery-img" data-fancybox="gallery-img" href="/assets/img/gallery/gallery-01.jpg" title="Demo 01"><i className="ti ti-eye"></i></Link>
                                                        <Link to="#"><i className="ti ti-download"></i></Link>
                                                    </div>
                                                </div>
                                                <div className="img-wrap">
                                                    <img src="/assets/img/gallery/gallery-02.jpg" alt="img" />
                                                    <div className="img-overlay">
                                                        <Link className="gallery-img" data-fancybox="gallery-img" href="/assets/img/gallery/gallery-02.jpg" title="Demo 02"><i className="ti ti-eye"></i></Link>
                                                        <Link to="#"><i className="ti ti-download"></i></Link>
                                                    </div>
                                                </div>
                                                <div className="img-wrap">
                                                    <img src="/assets/img/gallery/gallery-03.jpg" alt="img" />
                                                    <div className="img-overlay">
                                                        <Link className="gallery-img" data-fancybox="gallery-img" href="/assets/img/gallery/gallery-03.jpg" title="Demo 03"><i className="ti ti-eye"></i></Link>
                                                        <Link to="#"><i className="ti ti-download"></i></Link>
                                                    </div>
                                                </div>
                                                <div className="img-wrap">
                                                    <img src="/assets/img/gallery/gallery-04.jpg" alt="img" />
                                                    <div className="img-overlay">
                                                        <Link className="gallery-img" data-fancybox="gallery-img" href="/assets/img/gallery/gallery-04.jpg" title="Demo 04"><i className="ti ti-eye"></i></Link>
                                                        <Link to="#"><i className="ti ti-download"></i></Link>
                                                    </div>
                                                </div>
                                                <div className="img-wrap">
                                                    <img src="/assets/img/gallery/gallery-05.jpg" alt="img" />
                                                    <div className="img-overlay">
                                                        <Link className="gallery-img" data-fancybox="gallery-img" href="/assets/img/gallery/gallery-05.jpg" title="Demo     04"><i className="ti ti-eye"></i></Link>
                                                        <Link to="#"><i className="ti ti-download"></i></Link>
                                                    </div>
                                                </div>
                                            </div>
                                            <Link className="gallery-img view-all d-flex align-items-center justify-content-center mt-3" href="/assets/img/gallery/gallery-05.jpg" data-fancybox="gallery-img">
                                                View All Images<i className="ti ti-arrow-right ms-2"></i>
                                            </Link>
                                            <div className="emoj-group">
                                                <ul>
                                                    <li className="emoj-action"><Link to="#"><i className="ti ti-mood-smile"></i></Link>
                                                        <div className="emoj-group-list">
                                                            <ul>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-02.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-05.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-06.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-07.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-08.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-03.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-10.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-09.svg" alt="Icon" /></Link></li>
                                                                <li className="add-emoj"><Link to="#"><i className="ti ti-plus"></i></Link></li>
                                                            </ul>
                                                        </div>
                                                    </li>
                                                    <li><Link to="#" data-bs-toggle="modal" data-bs-target="#forward-message"><i className="ti ti-arrow-forward-up"></i></Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="chat-actions">
                                            <Link className="#" to="#" data-bs-toggle="dropdown">
                                                <i className="ti ti-dots-vertical"></i>
                                            </Link>
                                            <ul className="dropdown-menu dropdown-menu-end p-3">
                                                <li><Link className="dropdown-item reply-btn" to="#"><i className="ti ti-corner-up-left me-2"></i>Reply</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Forward</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-file-export me-2"></i>Copy</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#message-delete"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archeive Chat</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chat</Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="chats chats-right">
                                <div className="chat-content">
                                    <div className="chat-profile-name text-end">
                                        <h6>You<i className="ti ti-circle-filled fs-7 mx-2"></i><span className="chat-time">02:39 PM</span><span className="msg-read success"><i className="ti ti-checks"></i></span></h6>
                                    </div>
                                    <div className="chat-info">
                                        <div className="chat-actions">
                                            <Link className="#" to="#" data-bs-toggle="dropdown">
                                                <i className="ti ti-dots-vertical"></i>
                                            </Link>
                                            <ul className="dropdown-menu dropdown-menu-end p-3">
                                                <li><Link className="dropdown-item reply-btn" to="#"><i className="ti ti-corner-up-left me-2"></i>Reply</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Forward</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-file-export me-2"></i>Copy</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#message-delete"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archeive Chat</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chat</Link></li>
                                            </ul>
                                        </div>
                                        <div className="message-content">
                                            Send me your Profile Video if Any??
                                            <div className="emoj-group">
                                                <ul>
                                                    <li className="emoj-action"><Link to="#"><i className="ti ti-mood-smile"></i></Link>
                                                        <div className="emoj-group-list">
                                                            <ul>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-02.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-05.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-06.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-07.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-08.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-03.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-10.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-09.svg" alt="Icon" /></Link></li>
                                                                <li className="add-emoj"><Link to="#"><i className="ti ti-plus"></i></Link></li>
                                                            </ul>
                                                        </div>
                                                    </li>
                                                    <li><Link to="#" data-bs-toggle="modal" data-bs-target="#forward-message"><i className="ti ti-arrow-forward-up"></i></Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="chat-avatar">
                                    <img src="/assets/img/profiles/avatar-17.jpg" className="rounded-circle dreams_chat" alt="image" />
                                </div>
                            </div>
                            <div className="chats">
                                <div className="chat-avatar">
                                    <img src="/assets/img/profiles/avatar-06.jpg" className="rounded-circle" alt="image" />
                                </div>
                                <div className="chat-content">
                                    <div className="chat-profile-name">
                                        <h6>Edward Lietz<i className="ti ti-circle-filled fs-7 mx-2"></i><span className="chat-time">02:39 PM</span><span className="msg-read success"><i className="ti ti-checks"></i></span></h6>
                                    </div>
                                    <div className="chat-info">
                                        <div className="message-content">
                                            <div className="message-link">
                                                <div className="link-img">
                                                    <img src="/assets/img/icons/github.svg" alt="Icon" />
                                                </div>
                                                <Link to="#" className="link-primary mt-2">https://segmentfault.com/u/guanguans/articles</Link>
                                            </div>
                                            <div className="emoj-group">
                                                <ul>
                                                    <li className="emoj-action"><Link to="#"><i className="ti ti-mood-smile"></i></Link>
                                                        <div className="emoj-group-list">
                                                            <ul>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-02.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-05.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-06.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-07.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-08.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-03.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-10.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-09.svg" alt="Icon" /></Link></li>
                                                                <li className="add-emoj"><Link to="#"><i className="ti ti-plus"></i></Link></li>
                                                            </ul>
                                                        </div>
                                                    </li>
                                                    <li><Link to="#" data-bs-toggle="modal" data-bs-target="#forward-message"><i className="ti ti-arrow-forward-up"></i></Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="chat-actions">
                                            <Link className="#" to="#" data-bs-toggle="dropdown">
                                                <i className="ti ti-dots-vertical"></i>
                                            </Link>
                                            <ul className="dropdown-menu dropdown-menu-end p-3">
                                                <li><Link className="dropdown-item reply-btn" to="#"><i className="ti ti-corner-up-left me-2"></i>Reply</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Forward</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-file-export me-2"></i>Copy</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#message-delete"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archeive Chat</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chat</Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="chats">
                                <div className="chat-avatar">
                                    <img src="/assets/img/profiles/avatar-06.jpg" className="rounded-circle" alt="image" />
                                </div>
                                <div className="chat-content">
                                    <div className="chat-profile-name">
                                        <h6>Edward Lietz<i className="ti ti-circle-filled fs-7 mx-2"></i><span className="chat-time">02:39 PM</span><span className="msg-read success"><i className="ti ti-checks"></i></span></h6>
                                    </div>
                                    <div className="chat-info">
                                        <div className="message-content">
                                            <div className="chat-forward">
                                                <div className="forward-text text-primary"><i className="ti ti-arrow-forward me-2"></i>Forward</div>
                                            </div>
                                            <div className="file-attach">
                                                <span className="file-icon">
                                                    <i className="ti ti-files"></i>
                                                </span>
                                                <div className="ms-2 overflow-hidden">
                                                    <h6 className="mb-1">Ecommerce.zip</h6>
                                                    <p>14.23 KB</p>
                                                </div>
                                                <Link to="#" className="download-icon">
                                                    <i className="ti ti-download"></i>
                                                </Link>
                                            </div>
                                            <div className="emoj-group">
                                                <ul>
                                                    <li className="emoj-action"><Link to="#"><i className="ti ti-mood-smile"></i></Link>
                                                        <div className="emoj-group-list">
                                                            <ul>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-02.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-05.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-06.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-07.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-08.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-03.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-10.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-09.svg" alt="Icon" /></Link></li>
                                                                <li className="add-emoj"><Link to="#"><i className="ti ti-plus"></i></Link></li>
                                                            </ul>
                                                        </div>
                                                    </li>
                                                    <li><Link to="#" data-bs-toggle="modal" data-bs-target="#forward-message"><i className="ti ti-arrow-forward-up"></i></Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="chat-actions">
                                            <Link className="#" to="#" data-bs-toggle="dropdown">
                                                <i className="ti ti-dots-vertical"></i>
                                            </Link>
                                            <ul className="dropdown-menu dropdown-menu-end p-3">
                                                <li><Link className="dropdown-item reply-btn" to="#"><i className="ti ti-corner-up-left me-2"></i>Reply</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Forward</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-file-export me-2"></i>Copy</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#message-delete"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archeive Chat</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chat</Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="chats chats-right">
                                <div className="chat-content">
                                    <div className="chat-profile-name text-end">
                                        <h6>You<i className="ti ti-circle-filled fs-7 mx-2"></i><span className="chat-time">02:39 PM</span><span className="msg-read success"><i className="ti ti-checks"></i></span></h6>
                                    </div>
                                    <div className="chat-info">
                                        <div className="chat-actions">
                                            <Link className="#" to="#" data-bs-toggle="dropdown">
                                                <i className="ti ti-dots-vertical"></i>
                                            </Link>
                                            <ul className="dropdown-menu dropdown-menu-end p-3">
                                                <li><Link className="dropdown-item reply-btn" to="#"><i className="ti ti-corner-up-left me-2"></i>Reply</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Forward</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-file-export me-2"></i>Copy</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#message-delete"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archeive Chat</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chat</Link></li>
                                            </ul>
                                        </div>
                                        <div className="message-content">
                                            Send me your Profile Video if Any??
                                            <div className="emoj-group">
                                                <ul>
                                                    <li className="emoj-action"><Link to="#"><i className="ti ti-mood-smile"></i></Link>
                                                        <div className="emoj-group-list">
                                                            <ul>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-02.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-05.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-06.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-07.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-08.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-03.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-10.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-09.svg" alt="Icon" /></Link></li>
                                                                <li className="add-emoj"><Link to="#"><i className="ti ti-plus"></i></Link></li>
                                                            </ul>
                                                        </div>
                                                    </li>
                                                    <li><Link to="#" data-bs-toggle="modal" data-bs-target="#forward-message"><i className="ti ti-arrow-forward-up"></i></Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="chat-avatar">
                                    <img src="/assets/img/profiles/avatar-17.jpg" className="rounded-circle dreams_chat" alt="image" />
                                </div>
                            </div>
                            <div className="chats">
                                <div className="chat-avatar">
                                    <img src="/assets/img/profiles/avatar-06.jpg" className="rounded-circle" alt="image" />
                                </div>
                                <div className="chat-content">
                                    <div className="chat-profile-name">
                                        <h6>Edward Lietz<i className="ti ti-circle-filled fs-7 mx-2"></i><span className="chat-time">02:39 PM</span><span className="msg-read success"><i className="ti ti-checks"></i></span></h6>
                                    </div>
                                    <div className="chat-info">
                                        <div className="message-content">
                                            <div className="message-video">
                                                <video width="400" controls="">
                                                    <source src="/assets/img/video/video.mp4" type="video/mp4" />
                                                    Your browser does not support HTML5 video.
                                                </video>
                                            </div>
                                            <div className="emoj-group">
                                                <ul>
                                                    <li className="emoj-action"><Link to="#"><i className="ti ti-mood-smile"></i></Link>
                                                        <div className="emoj-group-list">
                                                            <ul>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-02.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-05.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-06.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-07.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-08.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-03.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-10.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-09.svg" alt="Icon" /></Link></li>
                                                                <li className="add-emoj"><Link to="#"><i className="ti ti-plus"></i></Link></li>
                                                            </ul>
                                                        </div>
                                                    </li>
                                                    <li><Link to="#" data-bs-toggle="modal" data-bs-target="#forward-message"><i className="ti ti-arrow-forward-up"></i></Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="chat-actions">
                                            <Link className="#" to="#" data-bs-toggle="dropdown">
                                                <i className="ti ti-dots-vertical"></i>
                                            </Link>
                                            <ul className="dropdown-menu dropdown-menu-end p-3">
                                                <li><Link className="dropdown-item reply-btn" to="#"><i className="ti ti-corner-up-left me-2"></i>Reply</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Forward</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-file-export me-2"></i>Copy</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#message-delete"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archeive Chat</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chat</Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="chats chats-right">
                                <div className="chat-content">
                                    <div className="chat-profile-name text-end">
                                        <h6>You<i className="ti ti-circle-filled fs-7 mx-2"></i><span className="chat-time">02:39 PM</span><span className="msg-read success"><i className="ti ti-checks"></i></span></h6>
                                    </div>
                                    <div className="chat-info">
                                        <div className="chat-actions">
                                            <Link className="#" to="#" data-bs-toggle="dropdown">
                                                <i className="ti ti-dots-vertical"></i>
                                            </Link>
                                            <ul className="dropdown-menu dropdown-menu-end p-3">
                                                <li><Link className="dropdown-item reply-btn" to="#"><i className="ti ti-corner-up-left me-2"></i>Reply</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Forward</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-file-export me-2"></i>Copy</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#message-delete"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archeive Chat</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chat</Link></li>
                                            </ul>
                                        </div>
                                        <div className="message-content">
                                            Thanks for Sharing!!! Can we have a call
                                            <div className="emoj-group">
                                                <ul>
                                                    <li className="emoj-action"><Link to="#"><i className="ti ti-mood-smile"></i></Link>
                                                        <div className="emoj-group-list">
                                                            <ul>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-02.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-05.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-06.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-07.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-08.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-03.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-10.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-09.svg" alt="Icon" /></Link></li>
                                                                <li className="add-emoj"><Link to="#"><i className="ti ti-plus"></i></Link></li>
                                                            </ul>
                                                        </div>
                                                    </li>
                                                    <li><Link to="#" data-bs-toggle="modal" data-bs-target="#forward-message"><i className="ti ti-arrow-forward-up"></i></Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="chat-avatar">
                                    <img src="/assets/img/profiles/avatar-17.jpg" className="rounded-circle dreams_chat" alt="image" />
                                </div>
                            </div>
                            <div className="chats">
                                <div className="chat-avatar">
                                    <img src="/assets/img/profiles/avatar-06.jpg" className="rounded-circle" alt="image" />
                                </div>
                                <div className="chat-content">
                                    <div className="chat-profile-name">
                                        <h6>Edward Lietz<i className="ti ti-circle-filled fs-7 mx-2"></i><span className="chat-time">02:39 PM</span><span className="msg-read success"><i className="ti ti-checks"></i></span></h6>
                                    </div>
                                    <div className="chat-info">
                                        <div className="message-content">
                                            <div className="chat-profile-name">
                                                <h6>You</h6>
                                            </div>
                                            <div className="message-reply">
                                                Thanks for Sharing!!! Can we have a call??
                                            </div>
                                            Yes Please
                                            <div className="emoj-group">
                                                <ul>
                                                    <li className="emoj-action"><Link to="#"><i className="ti ti-mood-smile"></i></Link>
                                                        <div className="emoj-group-list">
                                                            <ul>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-02.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-05.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-06.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-07.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-08.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-03.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-10.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-09.svg" alt="Icon" /></Link></li>
                                                                <li className="add-emoj"><Link to="#"><i className="ti ti-plus"></i></Link></li>
                                                            </ul>
                                                        </div>
                                                    </li>
                                                    <li><Link to="#" data-bs-toggle="modal" data-bs-target="#forward-message"><i className="ti ti-arrow-forward-up"></i></Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="chat-actions">
                                            <Link className="#" to="#" data-bs-toggle="dropdown">
                                                <i className="ti ti-dots-vertical"></i>
                                            </Link>
                                            <ul className="dropdown-menu dropdown-menu-end p-3">
                                                <li><Link className="dropdown-item reply-btn" to="#"><i className="ti ti-corner-up-left me-2"></i>Reply</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Forward</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-file-export me-2"></i>Copy</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#message-delete"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archeive Chat</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chat</Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="chats">
                                <div className="chat-avatar">
                                    <img src="/assets/img/profiles/avatar-06.jpg" className="rounded-circle" alt="image" />
                                </div>
                                <div className="chat-content">
                                    <div className="chat-profile-name">
                                        <h6>Edward Lietz<i className="ti ti-circle-filled fs-7 mx-2"></i><span className="chat-time">02:39 PM</span><span className="msg-read success"><i className="ti ti-checks"></i></span></h6>
                                    </div>
                                    <div className="chat-info">
                                        <div className="message-content">
                                            <div className="file-attach">
                                                <div className="d-flex align-items-center">
                                                    <span className="file-icon bg-danger text-white">
                                                        <i className="ti ti-phone-call"></i>
                                                    </span>
                                                    <div className="ms-2 overflow-hidden">
                                                        <h6 className="mb-1 text-truncate">Missed Audio Call</h6>
                                                        <p>10 Min 23 Sec</p>
                                                    </div>
                                                </div>
                                                <Link to="#" className="download-icon">
                                                    <i className="ti ti-download"></i>
                                                </Link>
                                            </div>
                                            <div className="emoj-group">
                                                <ul>
                                                    <li className="emoj-action"><Link to="#"><i className="ti ti-mood-smile"></i></Link>
                                                        <div className="emoj-group-list">
                                                            <ul>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-02.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-05.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-06.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-07.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-08.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-03.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-10.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-09.svg" alt="Icon" /></Link></li>
                                                                <li className="add-emoj"><Link to="#"><i className="ti ti-plus"></i></Link></li>
                                                            </ul>
                                                        </div>
                                                    </li>
                                                    <li><Link to="#" data-bs-toggle="modal" data-bs-target="#forward-message"><i className="ti ti-arrow-forward-up"></i></Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="chat-actions">
                                            <Link className="#" to="#" data-bs-toggle="dropdown">
                                                <i className="ti ti-dots-vertical"></i>
                                            </Link>
                                            <ul className="dropdown-menu dropdown-menu-end p-3">
                                                <li><Link className="dropdown-item reply-btn" to="#"><i className="ti ti-corner-up-left me-2"></i>Reply</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Forward</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-file-export me-2"></i>Copy</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#message-delete"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archeive Chat</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chat</Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="chats chats-right">
                                <div className="chat-content">
                                    <div className="chat-profile-name text-end">
                                        <h6>You<i className="ti ti-circle-filled fs-7 mx-2"></i><span className="chat-time">02:39 PM</span><span className="msg-read success"><i className="ti ti-checks"></i></span></h6>
                                    </div>
                                    <div className="chat-info">
                                        <div className="chat-actions">
                                            <Link className="#" to="#" data-bs-toggle="dropdown">
                                                <i className="ti ti-dots-vertical"></i>
                                            </Link>
                                            <ul className="dropdown-menu dropdown-menu-end p-3">
                                                <li><Link className="dropdown-item reply-btn" to="#"><i className="ti ti-corner-up-left me-2"></i>Reply</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Forward</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-file-export me-2"></i>Copy</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#message-delete"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archeive Chat</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chat</Link></li>
                                            </ul>
                                        </div>
                                        <div className="message-content">
                                            <div className="file-attach">
                                                <span className="file-icon bg-success text-white">
                                                    <i className="ti ti-phone-incoming"></i>
                                                </span>
                                                <div className="ms-2 overflow-hidden">
                                                    <h6 className="mb-1">Audio Call Ended</h6>
                                                    <p>07 Min 34 Sec</p>
                                                </div>
                                                <Link to="#" className="download-icon">
                                                    <i className="ti ti-download"></i>
                                                </Link>
                                            </div>
                                            <div className="emoj-group">
                                                <ul>
                                                    <li className="emoj-action"><Link to="#"><i className="ti ti-mood-smile"></i></Link>
                                                        <div className="emoj-group-list">
                                                            <ul>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-02.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-05.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-06.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-07.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-08.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-03.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-10.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-09.svg" alt="Icon" /></Link></li>
                                                                <li className="add-emoj"><Link to="#"><i className="ti ti-plus"></i></Link></li>
                                                            </ul>
                                                        </div>
                                                    </li>
                                                    <li><Link to="#" data-bs-toggle="modal" data-bs-target="#forward-message"><i className="ti ti-arrow-forward-up"></i></Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="chat-avatar">
                                    <img src="/assets/img/profiles/avatar-17.jpg" className="rounded-circle dreams_chat" alt="image" />
                                </div>
                            </div>
                            <div className="chats">
                                <div className="chat-avatar">
                                    <img src="/assets/img/profiles/avatar-06.jpg" className="rounded-circle" alt="image" />
                                </div>
                                <div className="chat-content">
                                    <div className="chat-profile-name">
                                        <h6>Edward Lietz<i className="ti ti-circle-filled fs-7 mx-2"></i><span className="chat-time">02:39 PM</span><span className="msg-read success"><i className="ti ti-checks"></i></span></h6>
                                    </div>
                                    <div className="message-content">
                                        <span className="animate-typing">is typing
                                            <span className="dot"></span>
                                            <span className="dot"></span>
                                            <span className="dot"></span>
                                        </span>
                                        <div className="emoj-group">
                                            <ul>
                                                <li className="emoj-action"><Link to="#"><i className="ti ti-mood-smile"></i></Link>
                                                    <div className="emoj-group-list">
                                                        <ul>
                                                            <li><Link to="#"><img src="/assets/img/icons/emonji-02.svg" alt="Icon" /></Link></li>
                                                            <li><Link to="#"><img src="/assets/img/icons/emonji-05.svg" alt="Icon" /></Link></li>
                                                            <li><Link to="#"><img src="/assets/img/icons/emonji-06.svg" alt="Icon" /></Link></li>
                                                            <li><Link to="#"><img src="/assets/img/icons/emonji-07.svg" alt="Icon" /></Link></li>
                                                            <li><Link to="#"><img src="/assets/img/icons/emonji-08.svg" alt="Icon" /></Link></li>
                                                            <li className="add-emoj"><Link to="#"><i className="ti ti-plus"></i></Link></li>
                                                        </ul>
                                                    </div>
                                                </li>
                                                <li><Link to="#" data-bs-toggle="modal" data-bs-target="#forward-message"><i className="ti ti-arrow-forward-up"></i></Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
                <div className="chat-footer">
                    <form className="footer-form">
                        <div className="chats reply-chat reply-div" id="reply-div">
                            <div className="chat-avatar">
                                <img src="/assets/img/profiles/avatar-06.jpg" className="rounded-circle" alt="image" />
                            </div>
                            <div className="chat-content">
                                <div className="chat-profile-name">
                                    <h6>Edward Lietz<i className="ti ti-circle-filled fs-7 mx-2"></i><span className="chat-time">02:39 PM</span><span className="msg-read success"><i className="ti ti-checks"></i></span></h6>
                                </div>
                                <div className="chat-info">
                                    <div className="message-content">
                                        <div className="message-reply reply-content">
                                            Thank you for your support
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <Link to="#" className="close-replay">
                                <i className="ti ti-x"></i>
                            </Link>
                        </div>
                        <div className="chat-footer-wrap">
                            <div className="form-item">
                                <Link to="#" className="action-circle"><i className="ti ti-microphone"></i></Link>
                            </div>
                            <div className="form-wrap">
                                <input type="text" className="form-control" placeholder="Type Your Message" />
                            </div>
                            <div className="form-item emoj-action-foot">
                                <Link to="#" className="action-circle"><i className="ti ti-mood-smile"></i></Link>
                                <div className="emoj-group-list-foot down-emoji-circle">
                                    <ul>
                                        <li><Link to="#"><img src="/assets/img/icons/emonji-02.svg" alt="Icon" /></Link></li>
                                        <li><Link to="#"><img src="/assets/img/icons/emonji-05.svg" alt="Icon" /></Link></li>
                                        <li><Link to="#"><img src="/assets/img/icons/emonji-06.svg" alt="Icon" /></Link></li>
                                        <li><Link to="#"><img src="/assets/img/icons/emonji-07.svg" alt="Icon" /></Link></li>
                                        <li><Link to="#"><img src="/assets/img/icons/emonji-08.svg" alt="Icon" /></Link></li>
                                        <li className="add-emoj"><Link to="#"><i className="ti ti-plus"></i></Link></li>
                                    </ul>
                                </div>
                            </div>
                            <div className="form-item position-relative d-flex align-items-center justify-content-center ">
                                <Link to="#" className="action-circle file-action position-absolute">
                                    <i className="ti ti-folder"></i>
                                </Link>
                                <input type="file" className="open-file position-relative" name="files" id="files" />
                            </div>
                            <div className="form-item">
                                <Link to="#" data-bs-toggle="dropdown">
                                    <i className="ti ti-dots-vertical"></i>
                                </Link>
                                <div className="dropdown-menu dropdown-menu-end p-3">
                                    <Link to="#" className="dropdown-item"><i className="ti ti-camera-selfie me-2"></i>Camera</Link>
                                    <Link to="#" className="dropdown-item"><i className="ti ti-photo-up me-2"></i>Gallery</Link>
                                    <Link to="#" className="dropdown-item"><i className="ti ti-music me-2"></i>Audio</Link>
                                    <Link to="#" className="dropdown-item"><i className="ti ti-map-pin-share me-2"></i>Location</Link>
                                    <Link to="#" className="dropdown-item"><i className="ti ti-user-check me-2"></i>Contact</Link>
                                </div>
                            </div>
                            <div className="form-btn">
                                <button className="btn btn-primary" type="submit">
                                    <i className="ti ti-send"></i>
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>



            <div className="chat-offcanvas offcanvas offcanvas-end" data-bs-scroll="true" data-bs-backdrop="false" tabIndex="-1" id="contact-profile" aria-labelledby="chatUserMoreLabel">
                <div className="offcanvas-header">
                    <h4 className="offcanvas-title" id="chatUserMoreLabel">Contact Info</h4>
                    <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"><i className="ti ti-x"></i></button>
                </div>
                <div className="offcanvas-body">
                    <div className="chat-contact-info">
                        <div className="profile-content">
                            <div className="contact-profile-info">
                                <div className="avatar avatar-xxl online mb-2">
                                    <img src="/assets/img/profiles/avatar-06.jpg" className="rounded-circle" alt="img" />
                                </div>
                                <h6>Edward Lietz</h6>
                                <p>Last seen at 07:15 PM</p>
                            </div>
                            <div className="row gx-3">
                                <div className="col">
                                    <Link className="action-wrap">
                                        <i className="ti ti-phone"></i>
                                        <p>Audio</p>
                                    </Link>
                                </div>
                                <div className="col">
                                    <Link className="action-wrap">
                                        <i className="ti ti-video"></i>
                                        <p>Video</p>
                                    </Link>
                                </div>
                                <div className="col">
                                    <Link className="action-wrap">
                                        <i className="ti ti-brand-hipchat"></i>
                                        <p>Chat</p>
                                    </Link>
                                </div>
                                <div className="col">
                                    <Link className="action-wrap">
                                        <i className="ti ti-search"></i>
                                        <p>Search</p>
                                    </Link>
                                </div>
                            </div>
                            <div className="content-wrapper">
                                <h5 className="sub-title">Profile Info</h5>
                                <div className="card">
                                    <div className="card-body">
                                        <ul className="list-group profile-item">
                                            <li className="list-group-item">
                                                <div className="profile-info">
                                                    <h6>Name</h6>
                                                    <p>Edward Lietz</p>
                                                </div>
                                                <div className="profile-icon">
                                                    <i className="ti ti-user-circle"></i>
                                                </div>
                                            </li>
                                            <li className="list-group-item">
                                                <div className="info">
                                                    <h6>Email Address</h6>
                                                    <p>info@example.com</p>
                                                </div>
                                                <div className="icon">
                                                    <i className="ti ti-mail-heart"></i>
                                                </div>
                                            </li>
                                            <li className="list-group-item">
                                                <div className="info">
                                                    <h6>Phone</h6>
                                                    <p>555-555-21541</p>
                                                </div>
                                                <div className="icon">
                                                    <i className="ti ti-phone-check"></i>
                                                </div>
                                            </li>
                                            <li className="list-group-item">
                                                <div className="info">
                                                    <h6>Bio</h6>
                                                    <p>Hello, I am using DreamsChat</p>
                                                </div>
                                                <div className="icon">
                                                    <i className="ti ti-user-check"></i>
                                                </div>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            <div className="content-wrapper">
                                <h5 className="sub-title">Social Profiles</h5>
                                <div className="card">
                                    <div className="card-body">
                                        <div className="social-icon">
                                            <Link to="#"><i className="ti ti-brand-facebook"></i></Link>
                                            <Link to="#"><i className="ti ti-brand-twitter"></i></Link>
                                            <Link to="#"><i className="ti ti-brand-instagram"></i></Link>
                                            <Link to="#"><i className="ti ti-brand-linkedin"></i></Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="content-wrapper">
                                <h5 className="sub-title">Media Details</h5>
                                <div className="chat-file">
                                    <div className="file-item action-wrap">
                                        <div className="accordion accordion-flush chat-accordion" id="mediafile">
                                            <div className="accordion-item">
                                                <h2 className="accordion-header">
                                                    <Link to="#" className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#chatuser-collapse1" aria-expanded="false" aria-controls="chatuser-collapse1">
                                                        <i className="ti ti-photo-shield me-2"></i>Photos
                                                    </Link>
                                                </h2>
                                                <div id="chatuser-collapse1" className="accordion-collapse collapse" data-bs-parent="#mediafile">
                                                    <div className="accordion-body">
                                                        <div className="chat-user-photo">
                                                            <div className="chat-img contact-gallery">
                                                                <div className="img-wrap">
                                                                    <img src="/assets/img/gallery/gallery-01.jpg" alt="img" />
                                                                    <div className="img-overlay">
                                                                        <Link className="gallery-img" data-fancybox="gallery-img" href="/assets/img/gallery/gallery-01.jpg" title="Demo 01"><i className="ti ti-eye"></i></Link>
                                                                        <Link to="#"><i className="ti ti-download"></i></Link>
                                                                    </div>
                                                                </div>
                                                                <div className="img-wrap">
                                                                    <img src="/assets/img/gallery/gallery-02.jpg" alt="img" />
                                                                    <div className="img-overlay">
                                                                        <Link className="gallery-img" data-fancybox="gallery-img" href="/assets/img/gallery/gallery-02.jpg" title="Demo 02"><i className="ti ti-eye"></i></Link>
                                                                        <Link to="#"><i className="ti ti-download"></i></Link>
                                                                    </div>
                                                                </div>
                                                                <div className="img-wrap">
                                                                    <img src="/assets/img/gallery/gallery-03.jpg" alt="img" />
                                                                    <div className="img-overlay">
                                                                        <Link className="gallery-img" data-fancybox="gallery-img" href="/assets/img/gallery/gallery-03.jpg" title="Demo 03"><i className="ti ti-eye"></i></Link>
                                                                        <Link to="#"><i className="ti ti-download"></i></Link>
                                                                    </div>
                                                                </div>
                                                                <div className="img-wrap">
                                                                    <img src="/assets/img/gallery/gallery-04.jpg" alt="img" />
                                                                    <div className="img-overlay">
                                                                        <Link className="gallery-img" data-fancybox="gallery-img" href="/assets/img/gallery/gallery-04.jpg" title="Demo 04"><i className="ti ti-eye"></i></Link>
                                                                        <Link to="#"><i className="ti ti-download"></i></Link>
                                                                    </div>
                                                                </div>
                                                                <div className="img-wrap">
                                                                    <img src="/assets/img/gallery/gallery-05.jpg" alt="img" />
                                                                    <div className="img-overlay">
                                                                        <Link className="gallery-img" data-fancybox="gallery-img" href="/assets/img/gallery/gallery-05.jpg" title="Demo     04"><i className="ti ti-eye"></i></Link>
                                                                        <Link to="#"><i className="ti ti-download"></i></Link>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="text-center">
                                                                <Link className="gallery-img view-all link-primary d-inline-flex align-items-center justify-content-center mt-3" href="/assets/img/gallery/gallery-05.jpg" data-fancybox="gallery-img">
                                                                    All Images<i className="ti ti-arrow-right ms-2"></i>
                                                                </Link>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="accordion-item">
                                                <h2 className="accordion-header">
                                                    <Link to="#" className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#media-video" aria-expanded="false" aria-controls="media-video">
                                                        <i className="ti ti-video me-2"></i>Videos
                                                    </Link>
                                                </h2>
                                                <div id="media-video" className="accordion-collapse collapse" data-bs-parent="#mediafile">
                                                    <div className="accordion-body">
                                                        <div className="chat-video">
                                                            <Link href="https://www.youtube.com/embed/Mj9WJJNp5wA" data-fancybox="" className="fancybox video-img">
                                                                <img src="/assets/img/video/video.jpg" alt="img" />
                                                                <span><i className="ti ti-player-play-filled"></i></span>
                                                            </Link>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="accordion-item">
                                                <h2 className="accordion-header">
                                                    <Link to="#" className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#media-links" aria-expanded="false" aria-controls="media-links">
                                                        <i className="ti ti-unlink me-2"></i>Links
                                                    </Link>
                                                </h2>
                                                <div id="media-links" className="accordion-collapse collapse" data-bs-parent="#mediafile">
                                                    <div className="accordion-body">
                                                        <div className="link-item">
                                                            <span className="link-icon">
                                                                <img src="/assets/img/icons/github-icon.svg" alt="icon" />
                                                            </span>
                                                            <div className="ms-2">
                                                                <p>https://segmentfault.com/u/ans</p>
                                                            </div>
                                                        </div>
                                                        <div className="link-item">
                                                            <span className="link-icon">
                                                                <img src="/assets/img/icons/info-icon.svg" alt="icon" />
                                                            </span>
                                                            <div className="ms-2">
                                                                <p>https://segmentfault.com/u/ans</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="accordion-item">
                                                <h2 className="accordion-header">
                                                    <Link to="#" className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#media-document" aria-expanded="false" aria-controls="media-document">
                                                        <i className="ti ti-unlink me-2"></i>Documents
                                                    </Link>
                                                </h2>
                                                <div id="media-document" className="accordion-collapse collapse" data-bs-parent="#mediafile">
                                                    <div className="accordion-body">
                                                        <div className="document-item">
                                                            <div className="d-flex align-items-center">
                                                                <span className="document-icon">
                                                                    <i className="ti ti-file-zip"></i>
                                                                </span>
                                                                <div className="ms-2">
                                                                    <h6>Ecommerce.zip</h6>
                                                                    <p>10.25 MB zip file</p>
                                                                </div>
                                                            </div>
                                                            <Link to="#" className="download-icon">
                                                                <i className="ti ti-download"></i>
                                                            </Link>
                                                        </div>
                                                        <div className="document-item">
                                                            <div className="d-flex align-items-center">
                                                                <span className="document-icon">
                                                                    <i className="ti ti-video"></i>
                                                                </span>
                                                                <div className="ms-2">
                                                                    <h6>video-1.mp4</h6>
                                                                    <p>20.50 MB video file</p>
                                                                </div>
                                                            </div>
                                                            <Link to="#" className="download-icon">
                                                                <i className="ti ti-download"></i>
                                                            </Link>
                                                        </div>
                                                        <div className="document-item">
                                                            <div className="d-flex align-items-center">
                                                                <span className="document-icon">
                                                                    <i className="ti ti-music"></i>
                                                                </span>
                                                                <div className="ms-2">
                                                                    <h6>Ecommerce.zip</h6>
                                                                    <p>6.25 MB audio file</p>
                                                                </div>
                                                            </div>
                                                            <Link to="#" className="download-icon">
                                                                <i className="ti ti-download"></i>
                                                            </Link>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="content-wrapper other-info">
                                <h5 className="sub-title">Common in 4 Groups</h5>
                                <div className="card">
                                    <div className="card-body list-group profile-item">
                                        <Link to="#" className="list-group-item">
                                            <div className="d-flex align-items-center">
                                                <div className="avatar avatar-lg bg-skyblue rounded-circle me-2">
                                                    GU
                                                </div>
                                                <div className="chat-user-info">
                                                    <h6>Gustov _family</h6>
                                                    <p>Mark, Elizabeth, Aaron, <span className="text-primary">More...</span></p>
                                                </div>
                                            </div>
                                            <span className="link-icon"><i className="ti ti-chevron-right"></i></span>
                                        </Link>
                                        <Link to="#" className="list-group-item border-0">
                                            <div className="d-flex align-items-center">
                                                <div className="avatar avatar-lg bg-info rounded-circle me-2">
                                                    AM
                                                </div>
                                                <div className="chat-user-info">
                                                    <h6>AM Technology</h6>
                                                    <p>Roper, Deborah, David, <span className="text-primary">More..


                                                        .</span></p>
                                                </div>
                                            </div>
                                            <span className="link-icon"><i className="ti ti-chevron-right"></i></span>
                                        </Link>
                                        <div className="text-center">
                                            <Link to="#" className="view-all link-primary d-inline-flex align-items-center justify-content-center">
                                                More Groups<i className="ti ti-arrow-right ms-2"></i>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="content-wrapper other-info mb-0">
                                <h5 className="sub-title">Others</h5>
                                <div className="card mb-0">
                                    <div className="card-body list-group profile-item">
                                        <Link to="#" className="list-group-item" data-bs-toggle="offcanvas" data-bs-target="#contact-favourite">
                                            <div className="profile-info">
                                                <h6><i className="ti ti-graph me-2 text-default"></i>Favorites</h6>
                                            </div>
                                            <div className="d-flex align-items-center">
                                                <span className="badge badge-danger count-message me-1">12</span>
                                                <span className="link-icon"><i className="ti ti-chevron-right"></i></span>
                                            </div>
                                        </Link>
                                        <Link to="#" className="list-group-item">
                                            <div className="profile-info">
                                                <h6><i className="ti ti-volume-off me-2 text-warning"></i>Mute Notifications</h6>
                                            </div>
                                            <div>
                                                <span className="link-icon"><i className="ti ti-chevron-right"></i></span>
                                            </div>
                                        </Link>
                                        <Link to="#" className="list-group-item">
                                            <div className="profile-info">
                                                <h6><i className="ti ti-user-off me-2 text-info"></i>Block Users</h6>
                                            </div>
                                            <div>
                                                <span className="link-icon"><i className="ti ti-chevron-right"></i></span>
                                            </div>
                                        </Link>
                                        <Link to="#" className="list-group-item">
                                            <div className="profile-info">
                                                <h6><i className="ti ti-user-x me-2 text-purple"></i>Report Users</h6>
                                            </div>
                                            <div>
                                                <span className="link-icon"><i className="ti ti-chevron-right"></i></span>
                                            </div>
                                        </Link>
                                        <Link to="#" data-bs-toggle="modal" data-bs-target="#delete-chat" className="list-group-item">
                                            <div className="profile-info">
                                                <h6><i className="ti ti-trash me-2 text-danger"></i>Delete Chat</h6>
                                            </div>
                                            <div>
                                                <span className="link-icon"><i className="ti ti-chevron-right"></i></span>
                                            </div>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>



            <div className="chat-offcanvas fav-canvas offcanvas offcanvas-end" data-bs-scroll="true" data-bs-backdrop="false" tabIndex="-1" id="contact-favourite">
                <div className="offcanvas-header">
                    <h4 className="offcanvas-title"><Link to="#" data-bs-toggle="offcanvas" data-bs-target="#contact-profile" data-bs-dismiss="offcanvas"><i className="ti ti-arrow-left me-2"></i></Link>Favourites</h4>
                    <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"><i className="ti ti-x"></i></button>
                </div>
                <div className="offcanvas-body">
                    <div className="favourite-chats">
                        <div className="text-end mb-4">
                            <Link to="#" className="btn btn-light"><i className="ti ti-heart-minus me-2"></i>Mark all Unfavourite</Link>
                        </div>
                        <div className="chats">
                            <div className="chat-avatar">
                                <img src="/assets/img/profiles/avatar-06.jpg" className="rounded-circle" alt="image" />
                            </div>
                            <div className="chat-content">
                                <div className="chat-profile-name">
                                    <h6>Edward Lietz<i className="ti ti-circle-filled fs-7 mx-2"></i><span className="chat-time">02:39 PM</span><span className="msg-read success"><i className="ti ti-checks"></i></span></h6>
                                </div>
                                <div className="chat-info">
                                    <div className="message-content">
                                        Thanks!!!, I ll Update you Once i check the Examples
                                    </div>
                                    <div className="chat-actions">
                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                            <i className="ti ti-dots-vertical"></i>
                                        </Link>
                                        <ul className="dropdown-menu dropdown-menu-end p-3">
                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Unfavourite</Link></li>
                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                        </ul>
                                    </div>
                                </div>
                                <p>Saved on 23 Septemer 2024</p>
                            </div>
                        </div>
                        <div className="chats">
                            <div className="chat-avatar">
                                <img src="/assets/img/profiles/avatar-04.jpg" className="rounded-circle" alt="image" />
                            </div>
                            <div className="chat-content">
                                <div className="chat-profile-name">
                                    <h6>Carla Jenkins<i className="ti ti-circle-filled fs-7 mx-2"></i><span className="chat-time">02:45 PM</span><span className="msg-read success"><i className="ti ti-checks"></i></span></h6>
                                </div>
                                <div className="chat-info">
                                    <div className="message-content bg-transparent p-0">
                                        <div className="message-audio">
                                            <audio controls="">
                                                <source src="/assets/img/audio/audio.mp3" type="audio/mpeg" />
                                                Your browser does not support the audio element.
                                            </audio>
                                        </div>
                                    </div>
                                    <div className="chat-actions">
                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                            <i className="ti ti-dots-vertical"></i>
                                        </Link>
                                        <ul className="dropdown-menu dropdown-menu-end p-3">
                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Unfavourite</Link></li>
                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                        </ul>
                                    </div>
                                </div>
                                <p>Saved on 26 Septemer 2024</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Chat;
