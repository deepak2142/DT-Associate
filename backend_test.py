import requests
import sys
import json
from datetime import datetime

class DTAssociateAPITester:
    def __init__(self, base_url="https://bizhelp-jodhpur.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.failed_tests = []

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}"
        if headers is None:
            headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    if isinstance(response_data, list):
                        print(f"   Response: List with {len(response_data)} items")
                    elif isinstance(response_data, dict):
                        print(f"   Response keys: {list(response_data.keys())}")
                except:
                    print(f"   Response: {response.text[:100]}...")
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"   Response: {response.text[:200]}...")
                self.failed_tests.append({
                    "test": name,
                    "endpoint": endpoint,
                    "expected": expected_status,
                    "actual": response.status_code,
                    "response": response.text[:200]
                })

            return success, response.json() if success and response.text else {}

        except requests.exceptions.Timeout:
            print(f"❌ Failed - Request timeout")
            self.failed_tests.append({
                "test": name,
                "endpoint": endpoint,
                "error": "Request timeout"
            })
            return False, {}
        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            self.failed_tests.append({
                "test": name,
                "endpoint": endpoint,
                "error": str(e)
            })
            return False, {}

    def test_root_endpoint(self):
        """Test API root endpoint"""
        return self.run_test("API Root", "GET", "", 200)

    def test_services_endpoint(self):
        """Test services endpoint"""
        success, response = self.run_test("Get Services", "GET", "services", 200)
        if success and isinstance(response, list):
            print(f"   Found {len(response)} services")
            if len(response) >= 9:
                print("   ✅ All 9 services present")
            else:
                print(f"   ⚠️  Expected 9 services, found {len(response)}")
        return success

    def test_testimonials_endpoint(self):
        """Test testimonials endpoint"""
        success, response = self.run_test("Get Testimonials", "GET", "testimonials", 200)
        if success and isinstance(response, list):
            print(f"   Found {len(response)} testimonials")
        return success

    def test_faqs_endpoint(self):
        """Test FAQs endpoint"""
        success, response = self.run_test("Get FAQs", "GET", "faqs", 200)
        if success and isinstance(response, list):
            print(f"   Found {len(response)} FAQs")
        return success

    def test_pricing_endpoint(self):
        """Test pricing endpoint"""
        success, response = self.run_test("Get Pricing", "GET", "pricing", 200)
        if success and isinstance(response, list):
            print(f"   Found {len(response)} pricing plans")
            if len(response) >= 3:
                print("   ✅ All pricing plans present")
        return success

    def test_contact_form_submission(self):
        """Test contact form submission"""
        test_data = {
            "name": f"Test User {datetime.now().strftime('%H%M%S')}",
            "email": "test@example.com",
            "phone": "9876543210",
            "service": "GST Returns",
            "message": "This is a test message for API testing"
        }
        
        success, response = self.run_test(
            "Submit Contact Form",
            "POST",
            "contact",
            200,
            data=test_data
        )
        
        if success:
            print("   ✅ Contact form submission successful")
            if 'id' in response:
                print(f"   Contact ID: {response['id']}")
        return success

    def test_get_contacts(self):
        """Test get contacts endpoint"""
        success, response = self.run_test("Get Contacts", "GET", "contacts", 200)
        if success and isinstance(response, list):
            print(f"   Found {len(response)} contact submissions")
        return success

    def test_blog_endpoints(self):
        """Test blog-related endpoints"""
        # Test get blog posts
        success1, response = self.run_test("Get Blog Posts", "GET", "blog", 200)
        if success1 and isinstance(response, list):
            print(f"   Found {len(response)} blog posts")
        
        # Test create blog post
        test_blog = {
            "title": f"Test Blog Post {datetime.now().strftime('%H%M%S')}",
            "excerpt": "This is a test blog post excerpt",
            "content": "This is the full content of the test blog post",
            "image": "https://example.com/test-image.jpg",
            "category": "Test"
        }
        
        success2, blog_response = self.run_test(
            "Create Blog Post",
            "POST",
            "blog",
            200,
            data=test_blog
        )
        
        if success2 and 'id' in blog_response:
            blog_id = blog_response['id']
            print(f"   Created blog post with ID: {blog_id}")
            
            # Test get specific blog post
            success3, _ = self.run_test(
                "Get Specific Blog Post",
                "GET",
                f"blog/{blog_id}",
                200
            )
            return success1 and success2 and success3
        
        return success1 and success2

def main():
    print("🚀 Starting DT Associate API Testing...")
    print("=" * 60)
    
    tester = DTAssociateAPITester()
    
    # Run all tests
    tests = [
        tester.test_root_endpoint,
        tester.test_services_endpoint,
        tester.test_testimonials_endpoint,
        tester.test_faqs_endpoint,
        tester.test_pricing_endpoint,
        tester.test_contact_form_submission,
        tester.test_get_contacts,
        tester.test_blog_endpoints,
    ]
    
    for test in tests:
        try:
            test()
        except Exception as e:
            print(f"❌ Test failed with exception: {str(e)}")
            tester.failed_tests.append({
                "test": test.__name__,
                "error": str(e)
            })
    
    # Print summary
    print("\n" + "=" * 60)
    print("📊 TEST SUMMARY")
    print("=" * 60)
    print(f"Total Tests: {tester.tests_run}")
    print(f"Passed: {tester.tests_passed}")
    print(f"Failed: {tester.tests_run - tester.tests_passed}")
    print(f"Success Rate: {(tester.tests_passed / tester.tests_run * 100):.1f}%")
    
    if tester.failed_tests:
        print("\n❌ FAILED TESTS:")
        for failure in tester.failed_tests:
            print(f"  - {failure.get('test', 'Unknown')}: {failure.get('error', failure.get('response', 'Unknown error'))}")
    
    return 0 if tester.tests_passed == tester.tests_run else 1

if __name__ == "__main__":
    sys.exit(main())