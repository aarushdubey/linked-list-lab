
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* ========== Singly Linked List (SLL) ========== */
typedef struct SLLNode {
    int data;
    struct SLLNode *next;
} SLLNode;

SLLNode* sll_create_node(int val) {
    SLLNode *n = malloc(sizeof(SLLNode));
    n->data = val;
    n->next = NULL;
    return n;
}

void sll_insert_head(SLLNode **head, int val) {
    SLLNode *n = sll_create_node(val);
    n->next = *head;
    *head = n;
}

void sll_insert_tail(SLLNode **head, int val) {
    SLLNode *n = sll_create_node(val);
    if (*head == NULL) {
        *head = n;
        return;
    }
    SLLNode *cur = *head;
    while (cur->next) cur = cur->next;
    cur->next = n;
}

int sll_delete_value(SLLNode **head, int val) {
    SLLNode *cur = *head, *prev = NULL;
    while (cur) {
        if (cur->data == val) {
            if (prev) prev->next = cur->next;
            else *head = cur->next;
            free(cur);
            return 1;
        }
        prev = cur; cur = cur->next;
    }
    return 0;
}

SLLNode* sll_search(SLLNode *head, int val) {
    while (head) {
        if (head->data == val) return head;
        head = head->next;
    }
    return NULL;
}

void sll_reverse(SLLNode **head) {
    SLLNode *prev = NULL, *cur = *head, *next = NULL;
    while (cur) {
        next = cur->next;
        cur->next = prev;
        prev = cur;
        cur = next;
    }
    *head = prev;
}

void sll_print(SLLNode *head) {
    printf("SLL: ");
    while (head) {
        printf("%d -> ", head->data);
        head = head->next;
    }
    printf("NULL\n");
}

void sll_free(SLLNode **head) {
    SLLNode *cur = *head;
    while (cur) {
        SLLNode *tmp = cur;
        cur = cur->next;
        free(tmp);
    }
    *head = NULL;
}

/* ========== Doubly Linked List (DLL) ========== */
typedef struct DLLNode {
    int key;             // used by LRU: key
    int value;           // used by LRU: value
    struct DLLNode *prev;
    struct DLLNode *next;
} DLLNode;

DLLNode* dll_create_node(int key, int value) {
    DLLNode *n = malloc(sizeof(DLLNode));
    n->key = key; n->value = value;
    n->prev = n->next = NULL;
    return n;
}

typedef struct DLL {
    DLLNode *head; // most-recently used for LRU front
    DLLNode *tail; // least-recently used for LRU end
    int size;
} DLL;

void dll_init(DLL *d) { d->head = d->tail = NULL; d->size = 0; }

void dll_insert_front(DLL *d, DLLNode *node) {
    node->prev = NULL;
    node->next = d->head;
    if (d->head) d->head->prev = node;
    d->head = node;
    if (!d->tail) d->tail = node;
    d->size++;
}

void dll_remove_node(DLL *d, DLLNode *node) {
    if (!node) return;
    if (node->prev) node->prev->next = node->next;
    else d->head = node->next;
    if (node->next) node->next->prev = node->prev;
    else d->tail = node->prev;
    node->prev = node->next = NULL;
    d->size--;
}

void dll_move_to_front(DLL *d, DLLNode *node) {
    if (!node || d->head == node) return;
    dll_remove_node(d, node);
    dll_insert_front(d, node);
}

void dll_print(DLL *d) {
    printf("DLL (front->back): ");
    DLLNode *cur = d->head;
    while (cur) {
        printf("(%d:%d) ", cur->key, cur->value);
        cur = cur->next;
    }
    printf("\n");
}

void dll_free(DLL *d) {
    DLLNode *cur = d->head;
    while (cur) {
        DLLNode *tmp = cur;
        cur = cur->next;
        free(tmp);
    }
    d->head = d->tail = NULL;
    d->size = 0;
}

/* ========== Simple Hash Table for LRU (Separate chaining) ========== */
#define HT_SIZE 10007  // prime-ish
typedef struct HTEntry {
    int key;
    DLLNode *node; // pointer to node in DLL
    struct HTEntry *next;
} HTEntry;

HTEntry *ht[HT_SIZE];

unsigned int hash_int(int key) {
    unsigned int x = (unsigned int) key;
    x = ((x >> 16) ^ x) * 0x45d9f3b;
    x = ((x >> 16) ^ x) * 0x45d9f3b;
    x = (x >> 16) ^ x;
    return x % HT_SIZE;
}

void ht_init() {
    for (int i = 0; i < HT_SIZE; ++i) ht[i] = NULL;
}

void ht_put(int key, DLLNode *node) {
    unsigned int h = hash_int(key);
    HTEntry *e = ht[h];
    while (e) {
        if (e->key == key) { e->node = node; return; }
        e = e->next;
    }
    HTEntry *ne = malloc(sizeof(HTEntry));
    ne->key = key; ne->node = node; ne->next = ht[h];
    ht[h] = ne;
}

DLLNode* ht_get(int key) {
    unsigned int h = hash_int(key);
    HTEntry *e = ht[h];
    while (e) {
        if (e->key == key) return e->node;
        e = e->next;
    }
    return NULL;
}

void ht_remove(int key) {
    unsigned int h = hash_int(key);
    HTEntry *e = ht[h], *prev = NULL;
    while (e) {
        if (e->key == key) {
            if (prev) prev->next = e->next;
            else ht[h] = e->next;
            free(e);
            return;
        }
        prev = e; e = e->next;
    }
}

void ht_free_all() {
    for (int i = 0; i < HT_SIZE; ++i) {
        HTEntry *e = ht[i];
        while (e) {
            HTEntry *tmp = e;
            e = e->next;
            free(tmp);
        }
        ht[i] = NULL;
    }
}

/* ========== LRU Cache Implementation ========== */
typedef struct LRUCache {
    int capacity;
    int size;
    DLL list;      // front=head=most-recent, tail=least-recent
} LRUCache;

LRUCache* lru_create(int capacity) {
    LRUCache *c = malloc(sizeof(LRUCache));
    c->capacity = capacity;
    c->size = 0;
    dll_init(&c->list);
    return c;
}

int lru_get(LRUCache *c, int key) {
    DLLNode *node = ht_get(key);
    if (!node) return -1; // not found
    dll_move_to_front(&c->list, node);
    return node->value;
}

void lru_put(LRUCache *c, int key, int value) {
    DLLNode *node = ht_get(key);
    if (node) {
        node->value = value;
        dll_move_to_front(&c->list, node);
        return;
    }
    // new node
    DLLNode *n = dll_create_node(key, value);
    dll_insert_front(&c->list, n);
    ht_put(key, n);
    c->size++;
    if (c->size > c->capacity) {
        // evict tail
        DLLNode *victim = c->list.tail;
        if (victim) {
            ht_remove(victim->key);
            dll_remove_node(&c->list, victim);
            free(victim);
            c->size--;
        }
    }
}

void lru_free(LRUCache *c) {
    dll_free(&c->list);
    free(c);
}

/* ========== Circular Linked List (CLL) for Playlist ========== */
typedef struct Song {
    char title[128];
    struct Song *next;
} Song;

typedef struct Playlist {
    Song *tail; // tail->next = head (first song)
    int size;
} Playlist;

void playlist_init(Playlist *p) { p->tail = NULL; p->size = 0; }

Song* song_create(const char *title) {
    Song *s = malloc(sizeof(Song));
    strncpy(s->title, title, sizeof(s->title)-1);
    s->title[sizeof(s->title)-1] = '\0';
    s->next = NULL;
    return s;
}

void playlist_add(Playlist *p, const char *title) {
    Song *s = song_create(title);
    if (!p->tail) {
        p->tail = s;
        s->next = s;
    } else {
        s->next = p->tail->next;
        p->tail->next = s;
        p->tail = s;
    }
    p->size++;
}

int playlist_remove(Playlist *p, const char *title) {
    if (!p->tail) return 0;
    Song *cur = p->tail->next; // head
    Song *prev = p->tail;
    for (int i = 0; i < p->size; ++i) {
        if (strcmp(cur->title, title) == 0) {
            if (cur == prev) { // only one
                free(cur);
                p->tail = NULL;
            } else {
                prev->next = cur->next;
                if (cur == p->tail) p->tail = prev;
                free(cur);
            }
            p->size--;
            return 1;
        }
        prev = cur; cur = cur->next;
    }
    return 0;
}

void playlist_show(Playlist *p) {
    if (!p->tail) { printf("Playlist is empty.\n"); return; }
    Song *cur = p->tail->next; // head
    printf("Playlist (head->...->tail):\n");
    for (int i = 0; i < p->size; ++i) {
        printf("  %d. %s\n", i+1, cur->title);
        cur = cur->next;
    }
}

void playlist_free(Playlist *p) {
    if (!p->tail) return;
    Song *cur = p->tail->next;
    Song *start = cur;
    do {
        Song *tmp = cur;
        cur = cur->next;
        free(tmp);
    } while (cur != start);
    p->tail = NULL; p->size = 0;
}

/* ========== Demo UI & Helpers ========== */
void pause_and_clear() {
    printf("Press Enter to continue...");
    getchar();
    // no terminal clearing to keep portability
}

/* Demo SLL */
void demo_sll() {
    SLLNode *head = NULL;
    int choice, val;
    while (1) {
        printf("\n--- SLL Demo ---\n");
        sll_print(head);
        printf("1) Insert head\n2) Insert tail\n3) Delete value\n4) Search\n5) Reverse\n6) Exit SLL demo\nChoose: ");
        if (scanf("%d", &choice) != 1) { while (getchar()!='\n'); break; }
        if (choice == 6) break;
        if (choice == 1) { printf("Value: "); scanf("%d", &val); sll_insert_head(&head, val); }
        else if (choice == 2) { printf("Value: "); scanf("%d", &val); sll_insert_tail(&head, val); }
        else if (choice == 3) { printf("Value: "); scanf("%d", &val); printf(sll_delete_value(&head, val) ? "Deleted\n":"Not found\n"); }
        else if (choice == 4) { printf("Value: "); scanf("%d", &val); SLLNode *found = sll_search(head, val); printf(found ? "Found\n":"Not found\n"); }
        else if (choice == 5) { sll_reverse(&head); printf("Reversed.\n"); }
        else printf("Invalid.\n");
    }
    sll_free(&head);
}

/* Demo DLL & LRU */
void demo_lru() {
    int capacity;
    printf("Create LRU Cache - Enter capacity: ");
    if (scanf("%d", &capacity) != 1 || capacity <= 0) { while (getchar()!='\n'); printf("Invalid capacity.\n"); return; }
    getchar(); // consume newline
    ht_init();
    LRUCache *c = lru_create(capacity);
    int choice, k, v;
    while (1) {
        printf("\n--- LRU Cache Demo (capacity=%d) ---\n", capacity);
        dll_print(&c->list);
        printf("1) Put (key, value)\n2) Get (key)\n3) Exit LRU demo\nChoose: ");
        if (scanf("%d", &choice) != 1) { while (getchar()!='\n'); break; }
        if (choice == 3) break;
        if (choice == 1) {
            printf("Key: "); scanf("%d", &k);
            printf("Value: "); scanf("%d", &v);
            lru_put(c, k, v);
            printf("Put done.\n");
        } else if (choice == 2) {
            printf("Key: "); scanf("%d", &k);
            int r = lru_get(c, k);
            if (r == -1) printf("Not found.\n"); else printf("Value = %d\n", r);
        } else printf("Invalid.\n");
    }
    // free everything
    lru_free(c);
    ht_free_all();
}

/* Demo Playlist (CLL) */
void demo_playlist() {
    Playlist p; playlist_init(&p);
    int choice; char buf[256];
    getchar(); // consume newline
    while (1) {
        printf("\n--- Playlist Demo ---\n");
        playlist_show(&p);
        printf("1) Add song\n2) Remove song\n3) Exit playlist demo\nChoose: ");
        if (scanf("%d", &choice) != 1) { while (getchar()!='\n'); break; }
        getchar();
        if (choice == 3) break;
        if (choice == 1) {
            printf("Song title: ");
            if (!fgets(buf, sizeof(buf), stdin)) break;
            buf[strcspn(buf, "\n")] = '\0';
            playlist_add(&p, buf);
            printf("Added.\n");
        } else if (choice == 2) {
            printf("Song title to remove: ");
            if (!fgets(buf, sizeof(buf), stdin)) break;
            buf[strcspn(buf, "\n")] = '\0';
            if (playlist_remove(&p, buf)) printf("Removed.\n"); else printf("Not found.\n");
        } else printf("Invalid.\n");
    }
    playlist_free(&p);
}

/* Main menu */
int main(void) {
    int choice = 0;
    while (1) {
        printf("\n==== Linked List Lab (Console Demo) ====\n");
        printf("1) Singly Linked List (SLL) demo\n");
        printf("2) LRU Cache demo (DLL + Hash)\n");
        printf("3) Playlist demo (Circular Linked List)\n");
        printf("4) Exit\n");
        printf("Choose: ");
        if (scanf("%d", &choice) != 1) {
            printf("Input error, exiting.\n");
            break;
        }
        if (choice == 1) demo_sll();
        else if (choice == 2) demo_lru();
        else if (choice == 3) demo_playlist();
        else if (choice == 4) { printf("Goodbye!\n"); break; }
        else printf("Invalid choice.\n");
    }
    // cleanup global HT if anything left
    ht_free_all();
    return 0;
}
