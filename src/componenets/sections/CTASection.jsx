import Link from "next/link";

export default function CTASection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Ready to Start Shopping?</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust us for all their shopping needs. Create an account today and get 10% off your first order!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/items" className="inline-flex items-center justify-center px-8 py-3 text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors">
              Browse Products
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center justify-center px-8 py-3 text-base font-medium rounded-md text-blue-600 bg-white border border-blue-600 hover:bg-blue-50 transition-colors"
            >
              Create Account
            </Link>
          </div>

          <p className="mt-6 text-sm text-gray-500">No credit card required • 30-day return policy • Free shipping over $50</p>
        </div>
      </div>
    </section>
  );
}
