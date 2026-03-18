import sqlite3
import os

db_path = os.path.join(os.path.dirname(__file__), 'blog.db')

try:
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    
    print(f"成功连接到数据库: {db_path}")
    
    print("\n开始创建comment_like表...")
    
    create_table_sql = """
    CREATE TABLE IF NOT EXISTS comment_like (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        comment_id INTEGER NOT NULL,
        user_id INTEGER NOT NULL,
        create_time DATETIME DEFAULT CURRENT_TIMESTAMP,
        update_time DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (comment_id) REFERENCES comment(id),
        FOREIGN KEY (user_id) REFERENCES sys_user(id),
        UNIQUE(comment_id, user_id)
    )
    """
    
    cursor.execute(create_table_sql)
    print("✓ comment_like表创建成功")
    
    print("\n开始创建索引...")
    
    index1_sql = "CREATE INDEX IF NOT EXISTS idx_comment_like_comment_id ON comment_like(comment_id)"
    cursor.execute(index1_sql)
    print("✓ idx_comment_like_comment_id索引创建成功")
    
    index2_sql = "CREATE INDEX IF NOT EXISTS idx_comment_like_user_id ON comment_like(user_id)"
    cursor.execute(index2_sql)
    print("✓ idx_comment_like_user_id索引创建成功")
    
    index3_sql = "CREATE INDEX IF NOT EXISTS idx_comment_like_create_time ON comment_like(create_time)"
    cursor.execute(index3_sql)
    print("✓ idx_comment_like_create_time索引创建成功")
    
    conn.commit()
    
    print("\n验证comment_like表是否创建成功:")
    cursor.execute("SELECT name FROM sqlite_master WHERE type='table' AND name='comment_like'")
    result = cursor.fetchone()
    if result:
        print("✓ comment_like表已成功创建!")
        
        cursor.execute("PRAGMA table_info(comment_like)")
        columns = cursor.fetchall()
        print("\n表结构:")
        for col in columns:
            print(f"  {col[1]} - {col[2]}")
        
        print("\n索引列表:")
        cursor.execute("SELECT name FROM sqlite_master WHERE type='index' AND tbl_name='comment_like'")
        indexes = cursor.fetchall()
        for idx in indexes:
            print(f"  ✓ {idx[0]}")
    else:
        print("✗ comment_like表创建失败!")
    
    cursor.close()
    conn.close()
    print("\n数据库连接已关闭")
    
except Exception as e:
    print(f"发生错误: {e}")
    import traceback
    traceback.print_exc()
