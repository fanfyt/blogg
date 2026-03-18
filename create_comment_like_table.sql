-- 创建评论点赞表
CREATE TABLE IF NOT EXISTS comment_like (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    comment_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL,
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP,
    update_time DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (comment_id) REFERENCES comment(id),
    FOREIGN KEY (user_id) REFERENCES sys_user(id),
    UNIQUE(comment_id, user_id)
);

-- 创建索引
CREATE INDEX IF NOT EXISTS idx_comment_like_comment_id ON comment_like(comment_id);
CREATE INDEX IF NOT EXISTS idx_comment_like_user_id ON comment_like(user_id);
CREATE INDEX IF NOT EXISTS idx_comment_like_create_time ON comment_like(create_time);
